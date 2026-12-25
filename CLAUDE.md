# Working on Photographme

Project rules for anyone (human or AI) changing this repository.

- Read `docs/ARCHITECTURE.md` and the latest file in `docs/timeline/` first.
- Business rules (prices, deposits, refunds, availability) live in
  `packages/core` and must keep their tests passing. Change the rule and its
  test together. Keep `packages/core/src/catalog.ts` and `supabase/seed.sql` in step.
- Database changes are new files in `supabase/migrations/` — never edit an
  applied migration. Every table must have row-level security. Roles live only
  in `user_roles`, never on profiles and never from an email address.
- Bookings, payments and signatures are written by server code only.
- Design: dark violet "Locations" style (tokens in `apps/web/src/app/globals.css`),
  mobile first, 44 px touch targets, no emoji icons.
- Honesty rule: never claim a feature the app does not have; label AI-edited
  images "Edited" or "AI variant".
- Next.js 16 differs from older versions: read `apps/web/AGENTS.md` and
  `node_modules/next/dist/docs/` before using an unfamiliar API.
- Commit author: Md Habibur Rahman <eng.habibur.cse@gmail.com>. Clear commit
  messages; add a timeline note in `docs/timeline/` for each session.
- Run `npm run check` and `npm run build` before pushing.
