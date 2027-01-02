import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import { createPool, type Pool } from "mysql2";
import { databaseOptions, useUtc } from "./config";
import * as schema from "./schema";

/* In development, Next.js reloads this file after every change. Keeping the pool here stops it from opening new connections each time. */
const store = globalThis as typeof globalThis & { dbPool?: Pool };

function createPoolOnce() {
  /* Shared hosting allows few connections at once, so keep this number small. */
  const pool = createPool({ ...databaseOptions(), connectionLimit: 5 });
  pool.on("connection", (connection) => connection.query(useUtc));
  return pool;
}

const connect = () => drizzle((store.dbPool ??= createPoolOnce()), { schema, mode: "default" });
type Database = ReturnType<typeof connect>;
let database: Database | undefined;

/* Connects the first time it is used, not when this file is loaded.
   This lets "next build" and the public pages work where no database is set up, such as on Vercel. */
export const db = new Proxy({} as Database, {
  get(_target, key) {
    database ??= connect();
    const value = Reflect.get(database, key, database);
    return typeof value === "function" ? value.bind(database) : value;
  },
});
