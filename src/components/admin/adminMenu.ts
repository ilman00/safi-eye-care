import type { Permission } from "@/server/auth/permissions";

/* The admin menu. Add a line here when a new admin page is built.
   A line with a permission is shown only to the roles that have it (see src/server/auth/permissions.ts). */
export const adminMenu: { label: string; href: string; permission?: Permission }[] = [{ label: "Dashboard", href: "/admin" }];
