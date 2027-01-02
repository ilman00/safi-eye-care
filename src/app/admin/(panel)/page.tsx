import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { requireUser } from "@/server/auth/session";
import { db } from "@/server/db";
import { appointments, contactMessages } from "@/server/db/schema";

export const metadata: Metadata = { title: "Dashboard" };

/* Tells Next.js that this page waits for the database. Every admin page needs this line. */
export const instant = false;

export default async function DashboardPage() {
  const user = await requireUser();
  const [newAppointments, newMessages] = await Promise.all([
    db.$count(appointments, eq(appointments.status, "new")),
    db.$count(contactMessages, eq(contactMessages.status, "new")),
  ]);

  return (
    <>
      <h1 className="text-2xl font-bold text-accent">Welcome, {user.name}</h1>
      <p className="mt-1 text-gray-600">This is what is waiting for the clinic.</p>
      <dl className="mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
        {[
          { label: "New appointment requests", value: newAppointments },
          { label: "New messages", value: newMessages },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse rounded-2xl border border-gray-200 bg-white p-6">
            <dt className="mt-1 text-sm text-gray-600">{label}</dt>
            <dd className="text-4xl font-bold text-primary">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
