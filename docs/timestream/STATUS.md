# Status

_Last updated: 29 December 2026_

## Where we are
- **Sprint 1 (Foundation)** in progress.
- Done: monorepo, home page (dark violet Locations style, real photos),
  business rules with 15 tests, Supabase database design with row-level
  security (tested on PostgreSQL 16), GitHub Actions CI, Cloudflare Workers
  setup (builds and previews correctly; bundle about 1.6 MB, free limit 3 MB).
- The live Cloudflare deploy is wired up but **not yet live**: it waits for
  two GitHub secrets (see `DEPLOY.md`).

## Next step
1. Habib adds the Cloudflare secrets → first live deploy.
2. Add a "Launching soon — bookings open in 2027" notice before sharing the
   link (bookings are not built yet). Waiting for Habib's go.
3. Supabase project → sign-in (email + Google) → booking flow.

## Waiting on Habib
- Cloudflare API token + Account ID as GitHub secrets (`DEPLOY.md`).
- Create a Supabase project (London region); share the URL and anon key only.
- Choose the global brand name; buy the domain next month on Cloudflare.
- Node.js 20.19+ on the PC (`node -v`).
