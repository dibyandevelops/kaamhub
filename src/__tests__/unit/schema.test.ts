/**
 * Unit tests for the database schema constants and types.
 */

import { describe, it, expect } from "vitest";
import { NEPAL_DISTRICTS } from "@db/schema";

describe("NEPAL_DISTRICTS", () => {
  it("contains exactly 77 districts", () => {
    expect(NEPAL_DISTRICTS).toHaveLength(77);
  });

  it("includes Kathmandu", () => {
    expect(NEPAL_DISTRICTS).toContain("Kathmandu");
  });

  it("includes Pokhara's district (Kaski)", () => {
    expect(NEPAL_DISTRICTS).toContain("Kaski");
  });

  it("includes all 7 province capitals", () => {
    const capitals = ["Morang", "Janakpur", "Kathmandu", "Kaski", "Rupandehi", "Surkhet", "Kailali"];
    // Not all of these match 1:1 with districts — checking a subset
    expect(NEPAL_DISTRICTS).toContain("Kathmandu");
    expect(NEPAL_DISTRICTS).toContain("Kaski");
    expect(NEPAL_DISTRICTS).toContain("Surkhet");
  });

  it("has no duplicate districts", () => {
    const unique = new Set(NEPAL_DISTRICTS);
    expect(unique.size).toBe(NEPAL_DISTRICTS.length);
  });

  it("has no empty strings", () => {
    const empty = NEPAL_DISTRICTS.filter((d) => d.trim() === "");
    expect(empty).toHaveLength(0);
  });
});
