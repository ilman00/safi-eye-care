import "server-only";
import { and, count, eq, gt, lt, sql } from "drizzle-orm";
import { headers } from "next/headers";
import type { LoginDetails } from "@/lib/loginSchema";
import { db } from "../db";
import { loginAttempts, users } from "../db/schema";
import { checkPassword } from "./password";
import { startSession } from "./session";

const WINDOW_MINUTES = 15;
/* Attempts allowed in that time. The first limit is for one person, so someone else's guessing does not lock the real owner out.
   The other two stop guessing across many accounts or from many addresses. */
const LIMITS = { emailAndIp: 5, ip: 20, email: 50 };

/* The last address is the one added by our own web server. Earlier ones can be faked by the visitor. */
async function visitorIp() {
  const forwarded = (await headers()).get("x-forwarded-for") ?? "";
  return forwarded.split(",").at(-1)!.trim().slice(0, 45) || "unknown";
}

export async function signIn({ email, password }: LoginDetails): Promise<"ok" | "wrong" | "blocked"> {
  const ip = await visitorIp();
  const windowStart = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000);

  /* Each attempt is saved before it is checked, so many attempts sent at the same moment are all counted. */
  await db.delete(loginAttempts).where(lt(loginAttempts.createdAt, windowStart));
  await db.insert(loginAttempts).values({ email, ip });

  const sameEmail = sql`${loginAttempts.email} = ${email}`;
  const sameIp = sql`${loginAttempts.ip} = ${ip}`;
  const [tries] = await db
    .select({
      email: count(sql`case when ${sameEmail} then 1 end`),
      ip: count(sql`case when ${sameIp} then 1 end`),
      emailAndIp: count(sql`case when ${sameEmail} and ${sameIp} then 1 end`),
    })
    .from(loginAttempts)
    .where(gt(loginAttempts.createdAt, windowStart));
  if (tries.emailAndIp > LIMITS.emailAndIp || tries.ip > LIMITS.ip || tries.email > LIMITS.email) return "blocked";

  const [user] = await db.select().from(users).where(eq(users.email, email));
  const correct = await checkPassword(password, user?.passwordHash);
  if (!user || !correct || !user.active) return "wrong";

  await startSession(user.id);
  await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
  await db.delete(loginAttempts).where(and(eq(loginAttempts.email, email), eq(loginAttempts.ip, ip)));
  return "ok";
}
