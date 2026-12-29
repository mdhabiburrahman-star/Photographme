# 29 December 2026 — Ready for Cloudflare (free)

## Done
- Added vinext + Cloudflare Workers setup to `apps/web`
  (`vite.config.ts`, `cloudflare.config.ts`, `postcss.config.mjs`).
- Checked the Cloudflare build in the Workers runtime locally: all pages load,
  images and styles correct, Day/Night and package tabs work, no browser errors.
- Turned off Next.js Cache Components (see decision 0004).
- GitHub Actions now also builds the Cloudflare version and deploys to
  Cloudflare on every push to `main` once the two secrets are added.
- Updated the test runner (Vitest 5) to remove a critical security warning.
- Node.js requirement is now 20.19+ or 22.12+ (needed by Vite).

## Waiting on Habib
- Create a Cloudflare API token and add the two secrets to GitHub.
- Domain next month: add it to the `photographme` Worker under Custom Domains.

## Later the same session — project memory set up like TheBaseHub
- Added `docs/PROMPT_ENGINEER.md` (read first in every session) and the
  `docs/timestream/` folder: README, STATUS, VISION, SPRINTS, PARKED, DEPLOY.
- Moved session notes from `docs/timeline/` to `docs/timestream/sessions/`.
- Standing rules recorded: idea check before building, ask before live
  systems, commit as Habib and push after each change, give pull and run
  commands, update the timestream at the end of every session.

## Decision — run as live
- No "launching soon" notice. The Cloudflare workers.dev site is treated as
  the live site; every tested push goes straight to it and Habib tests live
  until he buys the domain next month.
- Unbuilt features (booking, sign-in, vault, studio) keep their
  "coming soon" placeholder pages.
