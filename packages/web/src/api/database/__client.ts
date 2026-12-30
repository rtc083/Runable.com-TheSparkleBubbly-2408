// TEMPLATE-MANAGED (__ prefix) — do not edit. Define tables in ./schema.ts
// and query via: import { createDb } from "./database";
//
// Cloudflare D1 is a native SQLite database bound to the Worker as `env.DB`.
// It is not reached through a URL/token, so the client is created per request
// from the binding instead of a module-level singleton.
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

type AppDatabase = ReturnType<typeof drizzle<typeof schema>>;

/** Build a drizzle client from a Cloudflare D1 binding. */
export function createDb(d1: unknown): AppDatabase {
  return drizzle(d1 as Parameters<typeof drizzle>[0], { schema });
}
