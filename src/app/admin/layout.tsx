import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Admin | Safi Eye Care", template: "%s | Safi Eye Care Admin" },
  robots: { index: false, follow: false },
};

/* Every admin page depends on who is signed in, so nothing here is prepared in advance. Next.js requires Suspense for that. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p className="p-8 text-gray-600">Loading...</p>}>{children}</Suspense>;
}
