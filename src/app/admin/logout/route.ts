import { endSession } from "@/server/auth/session";

/* The Sign Out button posts here instead of calling an action, because this loads a completely new page.
   That removes patient details that Next.js would otherwise keep in the browser's memory. */
export async function POST() {
  await endSession();
  return new Response(null, { status: 303, headers: { Location: "/admin/login" } });
}
