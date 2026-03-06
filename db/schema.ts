/**
 * db/schema.ts
 * Drizzle ORM schema for KaamHub.
 *
 * Tables:
 *   profiles   — Freelancer / client user profiles (with PostGIS geography)
 *   gigs       — Service listings
 *   orders     — Purchases
 *   reviews    — Ratings left after order completion
 *
 * Run migrations:
 *   npx drizzle-kit generate
 *   npx drizzle-kit migrate
 */

import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  numeric,
  pgEnum,
  index,
  uniqueIndex,
  customType,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ── Custom PostGIS type ─────────────────────────────────────────
// Drizzle doesn't ship a built-in PostGIS type, so we define one.
// Stored as GEOGRAPHY(POINT, 4326) — WGS84 lon/lat.
const geography = customType<{
  data: string; // GeoJSON string or WKT returned by Postgres
  driverData: string;
}>({
  dataType() {
    return "GEOGRAPHY(POINT, 4326)";
  },
});

// ── Enums ───────────────────────────────────────────────────────

export const userRoleEnum = pgEnum("user_role", ["freelancer", "client", "both"]);
export const gigStatusEnum = pgEnum("gig_status", ["draft", "active", "paused", "deleted"]);
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "in_progress",
  "revision",
  "completed",
  "cancelled",
  "disputed",
]);

// ── Nepal's 77 Districts ────────────────────────────────────────
export const NEPAL_DISTRICTS = [
  // Province 1 (Koshi)
  "Taplejung", "Panchthar", "Ilam", "Jhapa", "Morang", "Sunsari",
  "Dhankuta", "Terhathum", "Sankhuwasabha", "Bhojpur", "Solukhumbu",
  "Okhaldhunga", "Khotang", "Udayapur",
  // Madhesh Province
  "Saptari", "Siraha", "Dhanusha", "Mahottari", "Sarlahi", "Rautahat",
  "Bara", "Parsa",
  // Bagmati Province
  "Sindhuli", "Ramechhap", "Dolakha", "Sindhupalchok", "Kavrepalanchok",
  "Lalitpur", "Bhaktapur", "Kathmandu", "Nuwakot", "Rasuwa", "Dhading",
  "Makwanpur", "Chitwan",
  // Gandaki Province
  "Gorkha", "Manang", "Mustang", "Myagdi", "Kaski", "Lamjung",
  "Tanahu", "Nawalpur", "Syangja", "Parbat", "Baglung",
  // Lumbini Province
  "Gulmi", "Palpa", "Arghakhanchi", "Kapilvastu", "Rupandehi", "Nawalparasi",
  "Pyuthan", "Rolpa", "Rukum East", "Dang", "Banke", "Bardiya",
  // Karnali Province
  "Dolpa", "Mugu", "Humla", "Jumla", "Kalikot", "Dailekh",
  "Jajarkot", "Rukum West", "Salyan", "Surkhet",
  // Sudurpashchim Province
  "Kailali", "Kanchanpur", "Dadeldhura", "Baitadi", "Darchula",
  "Bajhang", "Bajura", "Achham", "Doti",
] as const;

export type NepalDistrict = (typeof NEPAL_DISTRICTS)[number];

// ── profiles table ──────────────────────────────────────────────
export const profiles = pgTable(
  "profiles",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    // Auth — maps to your auth provider's user ID (e.g., NextAuth, Clerk)
    authUserId: text("auth_user_id").notNull().unique(),

    // Basic info
    fullName: text("full_name").notNull(),
    username: text("username").notNull().unique(),
    email: text("email").notNull().unique(),
    avatarUrl: text("avatar_url"),
    bio: text("bio"),

    // Nepal-specific
    district: text("district")
      .$type<NepalDistrict>()
      .notNull()
      .default("Kathmandu"),

    // PostGIS geography point (lon, lat) — WGS84
    // Insert using: ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)
    location: geography("location"),

    // Role & status
    role: userRoleEnum("role").notNull().default("client"),
    isVerified: boolean("is_verified").notNull().default(false),
    isActive: boolean("is_active").notNull().default(true),

    // Seller stats (denormalized for performance)
    totalGigs: integer("total_gigs").notNull().default(0),
    totalOrders: integer("total_orders").notNull().default(0),
    avgRating: numeric("avg_rating", { precision: 3, scale: 2 })
      .notNull()
      .default("0.00"),
    completionRate: numeric("completion_rate", { precision: 5, scale: 2 })
      .notNull()
      .default("0.00"),

    // Timestamps
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    // Speed up district-based lookups (e.g., "find all freelancers in Kathmandu")
    districtIdx: index("profiles_district_idx").on(table.district),
    // Speed up auth lookups
    authUserIdx: uniqueIndex("profiles_auth_user_idx").on(table.authUserId),
  })
);

// ── gigs table ──────────────────────────────────────────────────
export const gigs = pgTable(
  "gigs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sellerId: uuid("seller_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    subcategory: text("subcategory"),
    tags: text("tags").array().notNull().default([]),

    // Pricing in NPR (Nepali Rupees) — stored as integers (paisa * 100 optional, or just NPR)
    priceBasic: integer("price_basic").notNull(), // in NPR
    priceStandard: integer("price_standard"),
    pricePremium: integer("price_premium"),

    deliveryDays: integer("delivery_days").notNull().default(3),
    revisionsIncluded: integer("revisions_included").notNull().default(1),

    status: gigStatusEnum("status").notNull().default("draft"),
    thumbnailUrl: text("thumbnail_url"),
    galleryUrls: text("gallery_urls").array().notNull().default([]),

    // Denormalized stats
    totalOrders: integer("total_orders").notNull().default(0),
    avgRating: numeric("avg_rating", { precision: 3, scale: 2 })
      .notNull()
      .default("0.00"),
    reviewCount: integer("review_count").notNull().default(0),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    sellerIdx: index("gigs_seller_idx").on(table.sellerId),
    categoryIdx: index("gigs_category_idx").on(table.category),
    statusIdx: index("gigs_status_idx").on(table.status),
  })
);

// ── orders table ─────────────────────────────────────────────────
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  gigId: uuid("gig_id")
    .notNull()
    .references(() => gigs.id),
  buyerId: uuid("buyer_id")
    .notNull()
    .references(() => profiles.id),
  sellerId: uuid("seller_id")
    .notNull()
    .references(() => profiles.id),

  status: orderStatusEnum("status").notNull().default("pending"),
  amountNpr: integer("amount_npr").notNull(),
  requirements: text("requirements"),
  deliveryDueAt: timestamp("delivery_due_at", { withTimezone: true }),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ── reviews table ─────────────────────────────────────────────────
export const reviews = pgTable("reviews", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id)
    .unique(), // one review per order
  gigId: uuid("gig_id")
    .notNull()
    .references(() => gigs.id),
  reviewerId: uuid("reviewer_id")
    .notNull()
    .references(() => profiles.id),

  rating: integer("rating").notNull(), // 1–5
  comment: text("comment"),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// ── Relations ───────────────────────────────────────────────────
export const profilesRelations = relations(profiles, ({ many }) => ({
  gigs: many(gigs),
  ordersAsBuyer: many(orders, { relationName: "buyer" }),
  ordersAsSeller: many(orders, { relationName: "seller" }),
}));

export const gigsRelations = relations(gigs, ({ one, many }) => ({
  seller: one(profiles, {
    fields: [gigs.sellerId],
    references: [profiles.id],
  }),
  orders: many(orders),
  reviews: many(reviews),
}));

export const ordersRelations = relations(orders, ({ one }) => ({
  gig: one(gigs, { fields: [orders.gigId], references: [gigs.id] }),
  buyer: one(profiles, {
    fields: [orders.buyerId],
    references: [profiles.id],
    relationName: "buyer",
  }),
  seller: one(profiles, {
    fields: [orders.sellerId],
    references: [profiles.id],
    relationName: "seller",
  }),
  review: one(reviews),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  order: one(orders, { fields: [reviews.orderId], references: [orders.id] }),
  gig: one(gigs, { fields: [reviews.gigId], references: [gigs.id] }),
  reviewer: one(profiles, {
    fields: [reviews.reviewerId],
    references: [profiles.id],
  }),
}));

// ── Type exports ─────────────────────────────────────────────────
export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
export type Gig = typeof gigs.$inferSelect;
export type NewGig = typeof gigs.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
