# 0004 — Website on Cloudflare Workers (free plan) with vinext

Date: 29 December 2026 · Status: accepted

## Context
Habib wants the website online now at no cost, with the domain bought next
month. Decision 0003 already put the domain, DNS and photo storage (R2) on
Cloudflare.

## Decision
- Deploy `apps/web` to Cloudflare Workers using **vinext**, Cloudflare's
  recommended way to run Next.js 16 on Workers. Next.js itself still runs
  locally with `npm run dev` exactly as before.
- Worker name `photographme`, free address `photographme.<account>.workers.dev`
  until the domain is added.
- Deploys run from GitHub Actions on every push to `main`, after typecheck,
  tests, lint and both builds pass. Secrets: `CLOUDFLARE_API_TOKEN`,
  `CLOUDFLARE_ACCOUNT_ID`.
- Next.js "Cache Components" are switched off: vinext support is experimental
  and would need a paid KV cache. Nothing in the app used them.
- No paid add-ons: no KV cache, no Cloudflare Images. Photos are already
  resized to 1400 px.

## Limits and risks
- Free plan: 3 MB compressed Worker (current build about 1.6 MB uncompressed),
  100,000 requests a day, 128 MB memory.
- vinext is newer than Next.js's own server; if a feature breaks, the same app
  can move to Render (Node) without code changes (`vinext init --platform=node`
  or plain `next start`).
- The camera upload service still needs an always-on host (Render, Sprint 3).
- Until booking works, the live site must not suggest that bookings are open.
