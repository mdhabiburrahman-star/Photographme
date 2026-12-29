# Sprints

Planned order; it may change as we learn. Each sprint ends with a tested
version deployed to the live site.

## Sprint 1 — Foundation, accounts and booking (in progress)
- [x] Monorepo, TypeScript, Next.js 16, Tailwind 4
- [x] Home page in the dark violet Locations style with real photos
- [x] Business rules + tests (`packages/core`)
- [x] Supabase schema: profiles, roles, packages, calendar, bookings with
      double-booking protection, locked e-signed agreements, group consents,
      albums; row-level security
- [x] GitHub Actions CI
- [x] Cloudflare Workers setup and auto-deploy (waiting for secrets)
- [x] Timestream documentation and prompt-engineer guide
- [x] Decision: no launching-soon notice; workers.dev runs as the live test site until the domain
- [ ] Connect Supabase; sign-in (email + Google)
- [ ] Booking flow `/book`: package, weekend slot, people, travel,
      agreement e-signing, summary
- [ ] My bookings `/account`, cancellation with refund amount
- [ ] Admin: bookings list and calendar, confirm, packages, block/open dates

## Sprint 2 — Payments
Stripe checkout, deposits and balances, refunds, receipts.

## Sprint 3 — Camera upload and vault
Always-on upload service (Render), photos to Cloudflare R2, live album,
gallery access periods, downloads, delete.

## Sprint 4 — Travel guide
Map, spots ranked by weather, time and season, spot guides, pose coach.

## Sprint 5 — AI studio
AI variants per photo and in bundles, styles, prompt edits (labelled "AI
variant").

## Sprint 6 — Storage plans and launch
Vault storage plans, legal pages, domain, monitoring, launch.
