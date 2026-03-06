/**
 * src/lib/rate-limit.ts
 * Rate limiting using @upstash/ratelimit backed by Upstash Redis.
 *
 * Strategy: Sliding Window — 10 requests per 10 seconds per IP.
 * Applied to: /api/gigs and /api/auth (see middleware.ts)
 *
 * Sliding window is preferred over fixed window for API protection
 * because it prevents burst abuse at window boundaries.
 */

import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "./redis";

/**
 * `apiRatelimit` — the limiter applied to protected API routes.
 * 10 requests per 10-second sliding window per identifier (IP).
 */
export const apiRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "10 s"),
  /**
   * Analytics: log rate limit hits to Upstash for visibility.
   * Disable this in test environments to avoid side effects.
   */
  analytics: process.env.NODE_ENV === "production",
  /**
   * Prefix all Redis keys with "kaamhub:" to namespace them
   * in case this Redis instance is shared with other services.
   */
  prefix: "kaamhub:ratelimit",
});

/**
 * Helper to extract the real client IP from Next.js request headers.
 * Handles proxied environments (Vercel, Cloudflare, etc.).
 */
export function getClientIp(request: Request): string {
  // Vercel / Cloudflare
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    // "x-forwarded-for: client, proxy1, proxy2" — take the first (original client)
    return forwardedFor.split(",")[0].trim();
  }

  // Fallback header used by some reverse proxies
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  // Local dev fallback
  return "127.0.0.1";
}
