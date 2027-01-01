import type { Role } from "../db/schema";

/* What each role may do. Every admin page and action names one of these permissions. */
export const permissions = {
  appointments: ["admin", "staff"],
  messages: ["admin", "staff"],
  content: ["admin"], // reviews, videos, gallery, technology, blog, doctors
  settings: ["admin"], // clinic details and booking hours
  users: ["admin"],
} satisfies Record<string, Role[]>;

export type Permission = keyof typeof permissions;

export const can = (role: Role, permission: Permission) => (permissions[permission] as Role[]).includes(role);
