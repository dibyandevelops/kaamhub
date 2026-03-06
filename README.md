# 🏔️ KaamHub — Nepal's Freelance Marketplace

Nepal's answer to Fiverr. Connect skilled Nepali freelancers with clients — paid in NPR.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS |
| Database | Neon (PostgreSQL + PostGIS) via Drizzle ORM |
| Cache / Rate Limit | Upstash Redis + @upstash/ratelimit |
| Data Fetching | TanStack Query v5 + Axios |
| Testing | Vitest + Testing Library + MSW |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in:
- `NEON_DATABASE_URL` — from [console.neon.tech](https://console.neon.tech)
- `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` — from [console.upstash.com](https://console.upstash.com)

### 3. Set up the database

First, enable PostGIS (run once against your Neon DB):

```bash
psql $NEON_DATABASE_URL -f db/migrations/0000_init.sql
```

Then generate and apply the Drizzle schema:

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
kaamhub/
├── db/
│   ├── client.ts          # Neon singleton (WebSocket pool + HTTP)
│   ├── schema.ts          # Drizzle schema (profiles, gigs, orders, reviews)
│   └── migrations/        # SQL migration files
├── src/
│   ├── app/
│   │   ├── layout.tsx     # Root layout with QueryProvider
│   │   ├── page.tsx       # Home page
│   │   └── api/
│   │       ├── gigs/      # GET + POST /api/gigs
│   │       └── auth/      # /api/auth (placeholder)
│   ├── components/
│   │   └── providers/
│   │       └── QueryProvider.tsx
│   ├── hooks/
│   │   └── useApi.ts      # useApiQuery, useApiMutation, useApi
│   ├── lib/
│   │   ├── axios.ts       # Axios instance + ApiError class
│   │   ├── redis.ts       # Upstash Redis singleton
│   │   └── rate-limit.ts  # Ratelimit config + getClientIp
│   ├── types/
│   │   └── index.ts       # Shared TS types
│   └── __tests__/
│       ├── setup.ts       # Vitest global setup
│       └── unit/          # Unit tests
├── middleware.ts           # Edge rate limiting for /api/gigs + /api/auth
├── vitest.config.ts
├── drizzle.config.ts
├── tailwind.config.ts
└── next.config.ts
```

---

## Rate Limiting

The `middleware.ts` applies **10 requests per 10 seconds per IP** (sliding window) to:
- `/api/gigs/**`
- `/api/auth/**`

Returns `429 Too Many Requests` with `Retry-After` header when exceeded.

---

## Testing

```bash
npm test              # run all tests
npm run test:ui       # open Vitest UI
npm run test:coverage # coverage report
```

---

## Database: PostGIS Setup

The `profiles.location` column stores a `GEOGRAPHY(POINT, 4326)` for map-based features (e.g., "find freelancers near me").

Insert a location:
```sql
UPDATE profiles
SET location = ST_SetSRID(ST_MakePoint(85.3240, 27.7172), 4326) -- Kathmandu
WHERE id = '...';
```

Query by distance (within 50km of Kathmandu):
```sql
SELECT * FROM profiles
WHERE ST_DWithin(
  location,
  ST_SetSRID(ST_MakePoint(85.3240, 27.7172), 4326)::geography,
  50000 -- meters
);
```

---

## Nepal Districts

All 77 districts are available as a TypeScript const in `db/schema.ts`:

```ts
import { NEPAL_DISTRICTS } from "@db/schema";
// ["Taplejung", "Panchthar", ..., "Doti"]
```
