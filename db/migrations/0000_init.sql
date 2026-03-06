-- ─────────────────────────────────────────────────────────────────
-- KaamHub — Initial Migration
-- Run this BEFORE drizzle-kit migrate to set up PostGIS extension
-- ─────────────────────────────────────────────────────────────────

-- Enable PostGIS (Neon supports this via the postgis extension)
CREATE EXTENSION IF NOT EXISTS postgis;

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Note: After running this file manually (once), run:
--   npx drizzle-kit generate
--   npx drizzle-kit migrate
-- to apply the Drizzle-managed schema on top.
