import Image from "next/image";
import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";
import { adminMenu } from "@/components/admin/adminMenu";
import { can } from "@/server/auth/permissions";
import { requireUser } from "@/server/auth/session";

/* The frame around every admin page except the login page. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const items = adminMenu
    .filter(({ permission }) => !permission || can(user.role, permission))
    .map(({ label, href }) => ({ label, href }));

  return (
    <div className="min-h-screen flex-1 bg-gray-50 lg:flex">
      <aside className="bg-accent lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col">
        <Link href="/admin" className="block px-5 py-4 lg:py-6">
          <Image src="/logo/safi-logo-on-dark.svg" alt="Safi Eye Care admin" width={170} height={81} unoptimized loading="eager" className="h-14 w-auto lg:h-20" />
        </Link>
        <AdminNav items={items} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-8">
          <Link href="/" target="_blank" className="text-sm font-medium text-accent hover:underline">
            View website
          </Link>
          <div className="flex items-center gap-4">
            <p className="text-right text-sm leading-tight text-gray-900">
              {user.name}
              <span className="block text-xs capitalize text-gray-500">{user.role}</span>
            </p>
            <form action="/admin/logout" method="post">
              <button type="submit" className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-100">
                Sign Out
              </button>
            </form>
          </div>
        </header>
        <main className="flex-1 px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
