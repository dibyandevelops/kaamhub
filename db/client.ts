/**
 * db/client.ts
 * Neon PostgreSQL singleton using @neondatabase/serverless.
 * Uses WebSocket pooling in long-lived environments (e.g., API routes),
 * and HTTP-mode (no-websocket) for Edge runtime / Vercel Edge Functions.
 */

import { neon, neonConfig, Pool } from "@neondatabase/serverless";
import { drizzle as drizzleHttp } from "drizzle-orm/neon-http";
import { drizzle as drizzlePool } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as schema from "./schema";

// ── Environment validation ──────────────────────────────────────
if (!process.env.NEON_DATABASE_URL) {
  throw new Error(
    "[KaamHub] Missing NEON_DATABASE_URL environment variable.\n" +
      "Copy .env.local.example → .env.local and fill in your Neon connection string."
  );
}

const DATABASE_URL = process.env.NEON_DATABASE_URL;

// ── WebSocket pool (Node.js runtime — API routes, background jobs) ──
// Configure neon to use the `ws` package instead of the browser WebSocket
neonConfig.webSocketConstructor = ws;

// Singleton pool — avoids opening a new connection on every import
const globalForNeon = globalThis as unknown as { pool: Pool };

export const pool =
  globalForNeon.pool ??
  new Pool({
    connectionString: DATABASE_URL,
    // Keep connections alive in development hot-reload
    maxUses: 10000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForNeon.pool = pool;
}

/**
 * `db` — Drizzle ORM instance backed by the WebSocket pool.
 * Use this in Node.js API routes (`/app/api/**`).
 *
 * @example
 * import { db } from "@db/client";
 * const gigs = await db.select().from(schema.gigs).limit(10);
 */
export const db = drizzlePool(pool, { schema });

// ── HTTP client (Edge runtime / lightweight queries) ────────────
const sql = neon(DATABASE_URL);

/**
 * `dbHttp` — Drizzle ORM instance backed by Neon's HTTP transport.
 * Use this in Edge routes or Server Components where WebSockets are unavailable.
 *
 * @example
 * import { dbHttp } from "@db/client";
 * const profile = await dbHttp.select().from(schema.profiles).limit(1);
 */
export const dbHttp = drizzleHttp(sql, { schema });

export { schema };
