import { compare, hash } from "bcryptjs";
import { z } from "zod";

/* bcrypt reads only the first 72 bytes, so longer passwords are refused instead of being cut. */
export const newPasswordSchema = z
  .string()
  .min(10, "Use at least 10 characters.")
  .refine((value) => Buffer.byteLength(value) <= 72, "This password is too long.");

export const hashPassword = (password: string) => hash(password, 12);

/* A real hash of a random password that nobody knows. */
const unusedHash = "$2b$12$hI8qBTcxF99n1n6gKd63euawZOqN2ufWy4M0CdszsJ8qRziMBkdBi";

/* When the account does not exist, this still takes the same time, so the delay does not reveal which emails have one. */
export async function checkPassword(password: string, passwordHash: string | undefined) {
  const matches = await compare(password, passwordHash ?? unusedHash);
  return matches && passwordHash !== undefined;
}
