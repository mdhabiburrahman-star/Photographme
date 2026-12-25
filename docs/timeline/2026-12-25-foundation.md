# 25 December 2026 — Foundation

## Built
- Monorepo: `apps/web` (Next.js 16, React 19, TypeScript, Tailwind 4) and `packages/core`.
- New home page in the dark violet Locations style: hero with Day/Night edited
  portraits, How it works, Basic/Premium/Indoor packages with live prices,
  travel guide teaser, Real moments, Vault and AI studio cards, call to action.
- Placeholder pages for Book, Sign in, Privacy and Terms (no dead links).
- `packages/core`: 13 packages, pricing with extra people and travel, deposits,
  gallery access days, refunds, weekend availability with London time and buffer.
  15 unit tests passing.
- Supabase migration for Sprint 1 (profiles, roles, packages, dates, bookings,
  agreements, group consents, albums) with row-level security, double-booking
  protection and locked agreements; seed with packages and draft agreement v1.
  Tested on PostgreSQL 16.
- CI on GitHub: typecheck, tests, lint, build.
- Docs: architecture, decisions 0001–0003.

## Next (rest of Sprint 1)
1. Create the Supabase project and apply the migration.
2. Sign-in and registration (email + Google) with Supabase Auth.
3. Booking flow `/book`: package, weekend slot, people, travel, agreement, summary.
4. My bookings `/account` and cancellation with refund amount.
5. Admin: bookings list and calendar, confirm, packages, block/open dates.

## Waiting on Habib
- Supabase account and project (London region).
- Global brand name and domain.
