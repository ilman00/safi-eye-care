import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getCurrentUser } from "@/server/auth/session";

export const metadata: Metadata = { title: "Sign in" };

/* Tells Next.js that this page waits for the database. Every admin page needs this line. */
export const instant = false;

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/admin");

  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <Image src="/logo/safi-logo.svg" alt="Safi Eye Care" width={170} height={81} unoptimized loading="eager" className="mx-auto h-24 w-auto" />
        <h1 className="mt-6 text-center text-2xl font-bold text-accent">Admin Panel</h1>
        <p className="mt-1 text-center text-sm text-gray-600">Sign in to manage the clinic&apos;s website.</p>
        <LoginForm />
      </div>
    </main>
  );
}
