import { createInterface } from "node:readline/promises";
import { loadEnvConfig } from "@next/env";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { createConnection } from "mysql2/promise";
import { z } from "zod";
import { hashPassword, newPasswordSchema } from "../auth/password";
import { databaseOptions, useUtc } from "./config";
import { roles, sessions, users } from "./schema";

/* Run with "npm run admin:create". Adds an account for the admin panel.
   If the email already has an account, it gets the new name, password and role, so this also fixes a forgotten password. */
const accountSchema = z.object({
  name: z.string().trim().min(2, "Enter a name.").max(100),
  email: z.email("Enter a valid email address.").max(200).toLowerCase(),
  password: newPasswordSchema,
  role: z.enum(roles, "The role must be admin or staff."),
});

async function main() {
  loadEnvConfig(process.cwd());

  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const answers = {
    name: await prompt.question("Name: "),
    email: (await prompt.question("Email: ")).trim(),
    password: await prompt.question("Password (at least 10 characters, shown while you type): "),
    role: (await prompt.question("Role, admin or staff (press Enter for admin): ")).trim().toLowerCase() || "admin",
  };
  prompt.close();

  const account = accountSchema.safeParse(answers);
  if (!account.success) {
    console.error(`\nNothing was saved. ${account.error.issues.map((issue) => issue.message).join(" ")}`);
    process.exit(1);
  }

  const { name, email, password, role } = account.data;
  const passwordHash = await hashPassword(password);
  const connection = await createConnection(databaseOptions());
  await connection.query(useUtc);
  const db = drizzle(connection);

  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email));
  if (existing) {
    await db.update(users).set({ name, passwordHash, role, active: true }).where(eq(users.id, existing.id));
    await db.delete(sessions).where(eq(sessions.userId, existing.id));
  } else {
    await db.insert(users).values({ name, email, passwordHash, role });
  }
  await connection.end();
  console.log(`\n${existing ? "Updated" : "Created"} the ${role} account for ${email}. Sign in at /admin/login.`);
}

main().catch((error) => {
  console.error("\nThe account was not saved:", error);
  process.exit(1);
});
