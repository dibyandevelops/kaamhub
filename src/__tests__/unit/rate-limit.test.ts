/**
 * Unit tests for rate limiting utilities
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { getClientIp } from "@/lib/rate-limit";

describe("getClientIp", () => {
  const makeRequest = (headers: Record<string, string>) =>
    new Request("http://localhost/api/gigs", { headers });

  it("extracts IP from x-forwarded-for header", () => {
    const req = makeRequest({ "x-forwarded-for": "203.0.113.1, 10.0.0.1" });
    expect(getClientIp(req)).toBe("203.0.113.1");
  });

  it("returns the first IP when x-forwarded-for has multiple IPs", () => {
    const req = makeRequest({
      "x-forwarded-for": "1.2.3.4, 5.6.7.8, 9.10.11.12",
    });
    expect(getClientIp(req)).toBe("1.2.3.4");
  });

  it("falls back to x-real-ip when x-forwarded-for is absent", () => {
    const req = makeRequest({ "x-real-ip": "198.51.100.1" });
    expect(getClientIp(req)).toBe("198.51.100.1");
  });

  it("returns 127.0.0.1 as fallback when no IP header present", () => {
    const req = makeRequest({});
    expect(getClientIp(req)).toBe("127.0.0.1");
  });

  it("trims whitespace from extracted IP", () => {
    const req = makeRequest({ "x-forwarded-for": "  203.0.113.1  " });
    expect(getClientIp(req)).toBe("203.0.113.1");
  });
});
