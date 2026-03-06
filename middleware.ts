/**
 * middleware.ts  (project root — Next.js picks this up automatically)
 *
 * Runs on the Edge runtime BEFORE the request reaches any route handler.
 * Applies rate limiting to:
 *   /api/gigs/**
 *   /api/auth/**
 *
 * Returns 429 Too Many Requests with Retry-After header when limit is exceeded.
 */

import { NextRequest, NextResponse } from "next/server";
import { apiRatelimit, getClientIp } from "@/lib/rate-limit";

// ── Routes that require rate limiting ───────────────────────────
const RATE_LIMITED_PREFIXES = ["/api/gigs", "/api/auth"];

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  // Only apply rate limiting to the configured prefixes
  const isRateLimited = RATE_LIMITED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (!isRateLimited) {
    return NextResponse.next();
  }

  // ── Rate limit check ─────────────────────────────────────────
  const ip = getClientIp(request);
  const identifier = `ip:${ip}`;

  let rateLimitResult: Awaited<ReturnType<typeof apiRatelimit.limit>>;

  try {
    rateLimitResult = await apiRatelimit.limit(identifier);
  } catch (error) {
    // If Redis is unreachable, fail open (allow the request) and log the error.
    // Adjust this to fail closed (block all) if security > availability.
    console.error("[KaamHub] Rate limit check failed — failing open:", error);
    return NextResponse.next();
  }

  const { success, limit, remaining, reset } = rateLimitResult;

  // ── Add rate limit headers to every response (including successes) ──
  const headers = new Headers({
    "X-RateLimit-Limit": String(limit),
    "X-RateLimit-Remaining": String(remaining),
    "X-RateLimit-Reset": String(reset),
  });

  if (!success) {
    const retryAfterSeconds = Math.ceil((reset - Date.now()) / 1000);

    return NextResponse.json(
      {
        error: "Too Many Requests",
        message: `Rate limit exceeded. You can make ${limit} requests per 10 seconds. Please retry after ${retryAfterSeconds}s.`,
        retryAfter: retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          ...Object.fromEntries(headers),
          "Retry-After": String(retryAfterSeconds),
          "Content-Type": "application/json",
        },
      }
    );
  }

  // Pass through with rate limit headers attached
  const response = NextResponse.next();
  headers.forEach((value, key) => response.headers.set(key, value));
  return response;
}

// ── Matcher config ───────────────────────────────────────────────
// Only run middleware on API routes we care about.
// This keeps the middleware bundle small and avoids running on static assets.
export const config = {
  matcher: [
    "/api/gigs/:path*",
    "/api/auth/:path*",
  ],
};
