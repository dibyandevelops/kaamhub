/**
 * src/app/api/gigs/route.ts
 * GET /api/gigs  — fetch paginated active gigs
 * POST /api/gigs — create a new gig (requires auth)
 *
 * Rate limiting is handled at the middleware layer (middleware.ts).
 */

import { NextRequest, NextResponse } from "next/server";
import { db, schema } from "@db/client";
import { eq, desc, and, ilike, sql } from "drizzle-orm";
import { z } from "zod";

// ── Query params schema ──────────────────────────────────────────
const getGigsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  category: z.string().optional(),
  search: z.string().optional(),
  district: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const params = getGigsSchema.safeParse(
      Object.fromEntries(searchParams.entries())
    );

    if (!params.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: params.error.flatten() },
        { status: 400 }
      );
    }

    const { page, limit, category, search } = params.data;
    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [eq(schema.gigs.status, "active")];

    if (category) {
      conditions.push(eq(schema.gigs.category, category));
    }
    if (search) {
      conditions.push(ilike(schema.gigs.title, `%${search}%`));
    }

    const [gigsResult, countResult] = await Promise.all([
      db
        .select({
          id: schema.gigs.id,
          title: schema.gigs.title,
          category: schema.gigs.category,
          priceBasic: schema.gigs.priceBasic,
          deliveryDays: schema.gigs.deliveryDays,
          avgRating: schema.gigs.avgRating,
          reviewCount: schema.gigs.reviewCount,
          thumbnailUrl: schema.gigs.thumbnailUrl,
          seller: {
            id: schema.profiles.id,
            fullName: schema.profiles.fullName,
            username: schema.profiles.username,
            avatarUrl: schema.profiles.avatarUrl,
            district: schema.profiles.district,
            isVerified: schema.profiles.isVerified,
          },
        })
        .from(schema.gigs)
        .innerJoin(schema.profiles, eq(schema.gigs.sellerId, schema.profiles.id))
        .where(and(...conditions))
        .orderBy(desc(schema.gigs.totalOrders))
        .limit(limit)
        .offset(offset),

      db
        .select({ count: sql<number>`cast(count(*) as integer)` })
        .from(schema.gigs)
        .where(and(...conditions)),
    ]);

    const total = countResult[0]?.count ?? 0;

    return NextResponse.json({
      data: gigsResult,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("[GET /api/gigs]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// ── POST — create gig ────────────────────────────────────────────
const createGigSchema = z.object({
  title: z.string().min(10).max(200),
  description: z.string().min(50).max(5000),
  category: z.string().min(1),
  subcategory: z.string().optional(),
  tags: z.array(z.string()).max(10).default([]),
  priceBasic: z.number().int().min(100), // min Rs. 100
  priceStandard: z.number().int().optional(),
  pricePremium: z.number().int().optional(),
  deliveryDays: z.number().int().min(1).max(90),
  revisionsIncluded: z.number().int().min(0).max(99),
});

export async function POST(request: NextRequest) {
  try {
    // TODO: Extract sellerId from session/auth
    // const session = await getServerSession();
    // if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = createGigSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 422 }
      );
    }

    // Placeholder — replace with actual sellerId from auth session
    const TEMP_SELLER_ID = "00000000-0000-0000-0000-000000000000";

    const [newGig] = await db
      .insert(schema.gigs)
      .values({
        ...parsed.data,
        sellerId: TEMP_SELLER_ID,
        status: "draft",
      })
      .returning();

    return NextResponse.json({ data: newGig }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/gigs]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
