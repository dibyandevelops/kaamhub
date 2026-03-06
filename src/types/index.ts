/**
 * src/types/index.ts
 * Shared application-level TypeScript types.
 * DB-level types are exported from db/schema.ts.
 */

import type { Profile, Gig } from "@db/schema";

// ── API Response wrappers ────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface SingleResponse<T> {
  data: T;
}

// ── Gig-related ──────────────────────────────────────────────────

export type GigWithSeller = Gig & {
  seller: Pick<
    Profile,
    "id" | "fullName" | "username" | "avatarUrl" | "district" | "isVerified"
  >;
};

export interface CreateGigDto {
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  tags?: string[];
  priceBasic: number;
  priceStandard?: number;
  pricePremium?: number;
  deliveryDays: number;
  revisionsIncluded: number;
}

// ── Profile-related ──────────────────────────────────────────────

export interface UpdateProfileDto {
  fullName?: string;
  bio?: string;
  district?: string;
  avatarUrl?: string;
  /** Longitude, Latitude pair for PostGIS */
  coordinates?: [number, number];
}

// ── Filter / search ──────────────────────────────────────────────

export interface GigFilters {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
}

// ── UI ───────────────────────────────────────────────────────────

export type SellerLevel = "new" | "level1" | "level2" | "top" | "pro";

export function getSellerLevel(totalOrders: number, avgRating: number): SellerLevel {
  if (totalOrders >= 200 && Number(avgRating) >= 4.7) return "pro";
  if (totalOrders >= 100 && Number(avgRating) >= 4.5) return "top";
  if (totalOrders >= 50 && Number(avgRating) >= 4.0) return "level2";
  if (totalOrders >= 10) return "level1";
  return "new";
}
