/**
 * src/app/api/auth/route.ts
 * Placeholder auth endpoint — rate-limited via middleware.
 * Replace with NextAuth.js or Clerk handlers when auth is implemented.
 */

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // TODO: Integrate NextAuth / Clerk
  return NextResponse.json(
    { message: "Auth endpoint — coming soon." },
    { status: 501 }
  );
}
