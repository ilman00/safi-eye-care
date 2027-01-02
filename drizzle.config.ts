import { defineConfig } from "drizzle-kit";

/* Used by "npm run db:generate", which turns changes in schema.ts into SQL files in the drizzle folder. */
export default defineConfig({
  dialect: "mysql",
  schema: "./src/server/db/schema.ts",
  out: "./drizzle",
});
