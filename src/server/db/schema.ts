import {
  boolean,
  char,
  customType,
  date,
  datetime,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  tinyint,
  varchar,
} from "drizzle-orm/mysql-core";

/* After changing this file, run "npm run db:generate" and then "npm run db:migrate". */

/* A list or an object in one column. MariaDB returns it as text and MySQL as an object; this works with both. */
const json = <T extends object>(name: string) =>
  customType<{ data: T; driverData: string | T }>({
    dataType: () => "json",
    toDriver: (value) => JSON.stringify(value),
    fromDriver: (value) => (typeof value === "string" ? (JSON.parse(value) as T) : value),
  })(name);

/* Use datetime, not timestamp, for a time that can be empty: older MariaDB versions, such as the one in XAMPP, fill an empty timestamp themselves. */
const id = () => int("id").autoincrement().primaryKey();
const createdAt = () => timestamp("created_at").notNull().defaultNow();
const updatedAt = () => timestamp("updated_at").notNull().defaultNow().onUpdateNow();

/* Shared by everything the clinic shows on the website. */
const display = () => ({
  sample: boolean("sample").notNull().default(false), // true shows the "Sample" label
  published: boolean("published").notNull().default(true), // false hides it from the website
  sortOrder: int("sort_order").notNull().default(0), // lowest first
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/* ---------- Admin panel accounts ---------- */

export const roles = ["admin", "staff"] as const;
export type Role = (typeof roles)[number];

export const users = mysqlTable("users", {
  id: id(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 100 }).notNull(),
  role: mysqlEnum("role", roles).notNull().default("staff"),
  active: boolean("active").notNull().default(true), // false blocks sign-in without deleting the account
  lastLoginAt: datetime("last_login_at"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const sessions = mysqlTable(
  "sessions",
  {
    /* A SHA-256 hash of the cookie, so a leaked database cannot be used to sign in. */
    tokenHash: char("token_hash", { length: 64 }).primaryKey(),
    userId: int("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: datetime("expires_at").notNull(),
    createdAt: createdAt(),
  },
  (table) => [index("sessions_expires_idx").on(table.expiresAt)],
);

/* Recent sign-in attempts, used to slow down password guessing. */
export const loginAttempts = mysqlTable(
  "login_attempts",
  {
    id: id(),
    email: varchar("email", { length: 200 }).notNull(),
    ip: varchar("ip", { length: 45 }).notNull(),
    createdAt: createdAt(),
  },
  (table) => [index("login_attempts_created_idx").on(table.createdAt)],
);

/* ---------- Appointments and messages ---------- */

export const doctors = mysqlTable("doctors", {
  id: id(),
  name: varchar("name", { length: 100 }).notNull(),
  title: varchar("title", { length: 150 }).notNull(),
  photo: varchar("photo", { length: 300 }),
  active: boolean("active").notNull().default(true), // false removes the doctor from the booking page
  sortOrder: int("sort_order").notNull().default(0),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const appointmentStatuses = ["new", "confirmed", "completed", "cancelled", "no_show"] as const;

export const appointments = mysqlTable(
  "appointments",
  {
    id: id(),
    /* The number the patient is given, never the id, because ids can be guessed. */
    reference: varchar("reference", { length: 20 }).notNull().unique(),
    doctorId: int("doctor_id")
      .notNull()
      .references(() => doctors.id),
    /* The day and time in Pakistan, as on the booking page: "2027-01-15" and "14:30". */
    day: date("day", { mode: "string" }).notNull(),
    time: char("time", { length: 5 }).notNull(),
    durationMinutes: int("duration_minutes").notNull().default(30),
    /* "<doctorId>|<day>|<time>" while the appointment holds its time, null once it is cancelled.
       It must be unique, so the database itself refuses a double booking. */
    slotKey: varchar("slot_key", { length: 40 }).unique(),
    status: mysqlEnum("status", appointmentStatuses).notNull().default("new"),
    source: mysqlEnum("source", ["website", "staff"]).notNull().default("website"),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 200 }),
    age: tinyint("age", { unsigned: true }),
    notes: text("notes"),
    consentAt: datetime("consent_at"),
    staffNotes: text("staff_notes"),
    handledBy: int("handled_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("appointments_day_idx").on(table.day), index("appointments_status_idx").on(table.status)],
);

export const messageStatuses = ["new", "read", "answered"] as const;

export const contactMessages = mysqlTable(
  "contact_messages",
  {
    id: id(),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 200 }),
    topic: varchar("topic", { length: 100 }).notNull(),
    message: text("message").notNull(),
    status: mysqlEnum("status", messageStatuses).notNull().default("new"),
    staffNotes: text("staff_notes"),
    handledBy: int("handled_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [index("contact_messages_status_idx").on(table.status)],
);

/* ---------- Website content: the same fields as the data files it will replace ---------- */

export const reviews = mysqlTable("reviews", {
  id: id(),
  name: varchar("name", { length: 100 }).notNull(),
  rating: tinyint("rating").notNull(),
  treatment: varchar("treatment", { length: 150 }),
  age: tinyint("age", { unsigned: true }),
  reviewDate: date("review_date", { mode: "string" }),
  photo: varchar("photo", { length: 300 }),
  text: text("text").notNull(),
  ...display(),
});

export const patientVideos = mysqlTable("patient_videos", {
  id: id(),
  title: varchar("title", { length: 200 }).notNull(),
  youtubeUrl: varchar("youtube_url", { length: 300 }),
  treatment: varchar("treatment", { length: 150 }),
  ...display(),
});

export const galleryPhotos = mysqlTable("gallery_photos", {
  id: id(),
  src: varchar("src", { length: 300 }).notNull(),
  alt: varchar("alt", { length: 300 }).notNull(),
  caption: varchar("caption", { length: 200 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  ...display(),
});

/* One row holds what is now in technologyData.ts, technologyDetails.ts and machinePages.ts. */
export const technologies = mysqlTable("technologies", {
  id: id(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 150 }).notNull(),
  icon: varchar("icon", { length: 40 }).notNull(),
  image: varchar("image", { length: 300 }),
  text: text("text").notNull(),
  points: json<string[]>("points").notNull(),
  details: json<{ text: string; usedFor: { title: string; text: string }[] }>("details"),
  page: json<{
    facts: { label: string; value: string }[];
    stepsHeading: string;
    steps: { title: string; text: string }[];
    goodToKnow: string[];
    treatments: string[];
    questions: { question: string; answer: string }[];
  }>("page"),
  ...display(),
});

export const blogPosts = mysqlTable("blog_posts", {
  id: id(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  excerpt: text("excerpt").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  date: date("date", { mode: "string" }).notNull(),
  image: varchar("image", { length: 300 }),
  imageAlt: varchar("image_alt", { length: 300 }),
  art: varchar("art", { length: 40 }).notNull(),
  keyPoints: json<string[]>("key_points").notNull(),
  sections: json<{ heading: string; paragraphs: string[]; points?: string[] }[]>("sections").notNull(),
  urgent: text("urgent"),
  treatments: json<string[]>("treatments").notNull(),
  ...display(),
});

/* Single values such as the phone numbers, the address and the booking hours. */
export const settings = mysqlTable("settings", {
  name: varchar("name", { length: 60 }).primaryKey(),
  value: json<object>("value").notNull(),
  updatedAt: updatedAt(),
});
