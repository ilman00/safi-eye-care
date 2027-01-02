import { loadEnvConfig } from "@next/env";
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import { createConnection } from "mysql2/promise";
import { databaseOptions } from "./config";

/* Run with "npm run db:migrate". Creates the database if it does not exist, then adds any new tables and columns. */
async function main() {
  loadEnvConfig(process.cwd());
  const options = databaseOptions();
  const name = `\`${options.database.replaceAll("`", "``")}\``;

  let connection;
  try {
    connection = await createConnection(options);
  } catch (error) {
    if ((error as { code?: string }).code !== "ER_BAD_DB_ERROR") throw error;
    const server = await createConnection({ ...options, database: undefined });
    await server.query(`CREATE DATABASE ${name}`);
    await server.end();
    connection = await createConnection(options);
  }

  /* New tables copy this setting. Without it, Urdu text could be stored as question marks. */
  await connection.query(`ALTER DATABASE ${name} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await migrate(drizzle(connection), { migrationsFolder: "./drizzle" });
  await connection.end();
  console.log(`The database "${options.database}" is up to date.`);
}

main().catch((error) => {
  console.error("The database was not updated:", error);
  process.exit(1);
});
