/**
 * src/__tests__/setup.ts
 * Runs before every test file.
 * - Extends Vitest's `expect` with jest-dom matchers
 * - Mocks environment variables
 * - Cleans up after each test
 */

import "@testing-library/jest-dom";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Clean up DOM after each test to prevent leaks
afterEach(() => {
  cleanup();
});

// ── Mock environment variables ───────────────────────────────────
// These prevent real network calls during tests.
vi.stubEnv("NEON_DATABASE_URL", "postgresql://test:test@localhost/test");
vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://mock.upstash.io");
vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "mock_token");
vi.stubEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000");
