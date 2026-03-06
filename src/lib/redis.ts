/**
 * src/lib/redis.ts
 * Upstash Redis singleton for rate limiting.
 * Uses the REST API — no persistent TCP connection needed (works on Edge).
 */

import { Redis } from "@upstash/redis";

if (!process.env.UPSTASH_REDIS_REST_URL) {
  throw new Error(
    "[KaamHub] Missing UPSTASH_REDIS_REST_URL.\n" +
      "Get it from https://console.upstash.com → Redis → REST API."
  );
}
if (!process.env.UPSTASH_REDIS_REST_TOKEN) {
  throw new Error(
    "[KaamHub] Missing UPSTASH_REDIS_REST_TOKEN.\n" +
      "Get it from https://console.upstash.com → Redis → REST API."
  );
}

// Singleton pattern — avoids creating a new client on every module import
const globalForRedis = globalThis as unknown as { redis: Redis };

export const redis =
  globalForRedis.redis ??
  new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis;
}
