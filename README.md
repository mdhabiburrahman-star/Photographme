# Photographme

Travel guide, photographer and lifelong memory vault — one platform.
Visitors book a London guide-photographer, sign an agreement online, and their
photos land in a private vault while they shoot. Later: storage plans, AI art
studio, travel guide with 3D map and pose coach, photographer marketplace.

> Working name. The global brand name and domain will be decided before launch.

## Repository layout

| Path | What it is |
|---|---|
| `apps/web` | Customer website and (soon) admin portal — Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| `packages/core` | Business rules shared everywhere: packages, pricing, deposits, gallery access, refunds, weekend availability. Fully unit-tested |
| `supabase/` | Database: SQL migrations (tables, row-level security, double-booking protection) and seed data |
| `services/ingest` | Camera upload service (Sprint 3) |
| `docs/` | Prompt-engineer guide, timestream (project memory), architecture and decisions |

## Run it on your PC (Windows PowerShell)

First time:

```powershell
cd E:\
git clone https://github.com/mdhabiburrahman-star/photographme.git
cd E:\photographme
npm install
npm run dev
```

Then open http://localhost:3000

Every time after that:

```powershell
cd E:\photographme
git pull
npm install
npm run dev
```

Requires Node.js 20.19+ or 22.12+ (`node -v`).

## Quality checks

```powershell
npm test          # business-rule tests
npm run typecheck # TypeScript
npm run lint      # code style
npm run build     # production build
npm run check     # typecheck + tests + lint together
```

The same checks run automatically on GitHub for every push (`.github/workflows/ci.yml`).

## Live website (Cloudflare Workers)

Every push to `main` is checked and then deployed to Cloudflare automatically
(see `.github/workflows/ci.yml` and `docs/decisions/0004-cloudflare-workers.md`).

Preview the Cloudflare version on your PC before pushing:

```powershell
npm run preview:cf
```

## Database (Supabase)

The schema lives in `supabase/migrations/`. It is applied to your own Supabase
project with the Supabase CLI — see `docs/ARCHITECTURE.md` → "Database setup".
Secrets go in `apps/web/.env.local` (copy from `.env.example`); never commit them.

## Documentation

New session? Start with `docs/PROMPT_ENGINEER.md`.


- `docs/ARCHITECTURE.md` — how the system fits together
- `docs/decisions/` — why each major technology was chosen
- `docs/PROMPT_ENGINEER.md` — read first in every session
- `docs/timestream/` — status, sprints, parked ideas, deploy steps and session notes
