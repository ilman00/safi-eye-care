import { doctor } from "../doctor/doctorData";

/* PLACEHOLDERS: the clinic must confirm the doctors, OPD hours and appointment length before the website goes live.
   Later, the admin panel will provide the doctors and the times that are really free. */

export type BookingDoctor = { id: string; name: string; title: string; photo: string | null };

/* The first doctor comes from doctorData.ts. Add another line here for each extra doctor. */
export const bookingDoctors: BookingDoctor[] = [{ id: "doctor-1", name: doctor.name, title: doctor.role, photo: doctor.photo }];

export const bookingSettings = {
  /* OPD hours for each weekday, 24-hour clock. null means closed. */
  hours: {
    Mon: { from: "10:00", to: "17:00" },
    Tue: { from: "10:00", to: "17:00" },
    Wed: { from: "10:00", to: "17:00" },
    Thu: { from: "10:00", to: "17:00" },
    Fri: { from: "10:00", to: "17:00" },
    Sat: { from: "10:00", to: "14:00" },
    Sun: null,
  } as Record<string, { from: string; to: string } | null>,
  /* Extra closed days such as Eid, e.g. ["2027-03-10"]. */
  closedDates: [] as string[],
  slotMinutes: 30,
  /* The earliest time a patient can choose is this many minutes from now. */
  leadMinutes: 120,
  /* How many days ahead a patient can choose. */
  maxDaysAhead: 60,
};

/* Date helpers. A day is text like "2027-01-15", a time is "14:30", and "now" is "2027-01-15T14:30", all in Pakistan time. */

export const pakistanNow = () => new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString().slice(0, 16);

const toDate = (day: string) => new Date(`${day}T00:00:00Z`);
const addDays = (day: string, count: number) => new Date(toDate(day).getTime() + count * 86_400_000).toISOString().slice(0, 10);
const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const pad = (value: number) => String(value).padStart(2, "0");

const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(toDate(day));

export const formatDay = (day: string) => format(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const formatMonth = (month: string) => format(`${month}-01`, { month: "long", year: "numeric" });

export function formatTime(time: string) {
  const hour = Number(time.slice(0, 2));
  return `${hour % 12 || 12}:${time.slice(3, 5)} ${hour < 12 ? "AM" : "PM"}`;
}

export function shiftMonth(month: string, count: number) {
  const date = toDate(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 7);
}

/* Every day in a month, with empty places before the 1st so that weeks start on Monday. */
export function monthGrid(month: string): (string | null)[] {
  const first = toDate(`${month}-01`);
  const blanks = (first.getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return [...Array<null>(blanks).fill(null), ...Array.from({ length }, (_, i) => `${month}-${pad(i + 1)}`)];
}

export const lastBookableDay = (now: string) => addDays(now.slice(0, 10), bookingSettings.maxDaysAhead);

/* The times a patient can ask for on a day. Empty when the clinic is closed or the day is out of range. */
export function timesFor(day: string, now: string): string[] {
  const { hours, closedDates, slotMinutes, leadMinutes } = bookingSettings;
  const today = now.slice(0, 10);
  const open = hours[format(day, { weekday: "short" })];
  if (!open || day < today || day > lastBookableDay(now) || closedDates.includes(day)) return [];

  const daysAway = (toDate(day).getTime() - toDate(today).getTime()) / 86_400_000;
  const earliest = toMinutes(now.slice(11)) + leadMinutes - daysAway * 1440;
  const times: string[] = [];
  for (let start = toMinutes(open.from); start + slotMinutes <= toMinutes(open.to); start += slotMinutes) {
    if (start >= earliest) times.push(`${pad(Math.floor(start / 60))}:${pad(start % 60)}`);
  }
  return times;
}

export function firstBookableDay(now: string) {
  const last = lastBookableDay(now);
  for (let day = now.slice(0, 10); day <= last; day = addDays(day, 1)) {
    if (timesFor(day, now).length > 0) return day;
  }
  return now.slice(0, 10);
}
