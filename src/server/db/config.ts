import type { ConnectionOptions } from "mysql2";

/* Reads the database settings from .env.local (or from cPanel's environment variables when the site is live). */
export function databaseOptions() {
  const { DB_HOST = "127.0.0.1", DB_PORT = "3306", DB_USER, DB_PASSWORD = "", DB_NAME } = process.env;
  if (!DB_USER || !DB_NAME) {
    throw new Error("DB_USER and DB_NAME are missing. Add the database settings to .env.local, then restart.");
  }
  return {
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    charset: "utf8mb4", // needed for Urdu text
    /* MySQL 8 needs this to sign in with a password without TLS. Safe here because the connection never leaves this computer. */
    allowPublicKeyRetrieval: DB_HOST === "127.0.0.1" || DB_HOST === "localhost",
  } satisfies ConnectionOptions;
}

/* All times are stored in UTC, whatever time zone the database server uses. */
export const useUtc = "SET time_zone = '+00:00'";
