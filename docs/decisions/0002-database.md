# 0002 — Supabase (PostgreSQL) for data, Cloudflare R2 for photos

Date: 25 December 2026 · Status: accepted

## Decision
- Records (accounts, bookings, agreements, payments): the founder's own
  Supabase project — standard PostgreSQL with Auth and row-level security.
  Not Lovable Cloud, which cannot be moved to our own account later.
- Photos and AI images: Cloudflare R2. The database stores only paths and details.

## Why
- PostgreSQL is the industry-standard relational database: strong constraints
  (used here to make double booking impossible), mature tooling, portable to
  AWS, Google Cloud or self-hosting.
- R2 has no download (egress) fees, which matters for a photo product, and an
  Infrequent Access tier for old albums.

## Risks and safeguards
- Paid Supabase plan before launch (daily backups) plus weekly exports.
- Private buckets and short-lived signed links only.
- Large storage plans can cost more than they earn if filled: monitor usage,
  move old photos to the archive tier.
