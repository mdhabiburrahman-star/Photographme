# Architecture

## The platform in one picture

```
 Customer phone / browser            Photographer camera (Sprint 3)
          │                                   │ FTP over 5G hotspot
          ▼                                   ▼
 ┌──────────────────────┐            ┌──────────────────────┐
 │ apps/web (Next.js)   │            │ services/ingest      │
 │ website + admin      │            │ always-on upload svc │
 └─────────┬────────────┘            └─────────┬────────────┘
           │ uses packages/core (pricing, slots, refunds)
           ▼                                   ▼
 ┌──────────────────────┐            ┌──────────────────────┐
 │ Supabase (Postgres)  │            │ Cloudflare R2        │
 │ accounts, bookings,  │◀──paths────│ photos + thumbnails  │
 │ agreements, albums   │            │ (no download fees)   │
 └──────────────────────┘            └──────────────────────┘
           ▲
           │ Stripe (payments, Sprint 2) · email · AI image API (Sprint 5)
```

## Layers

| Layer | Technology | Why |
|---|---|---|
| Website and admin | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 | One codebase for public pages, booking flow and admin; server code keeps secrets off the browser; strong typing end to end |
| Business rules | `packages/core` (plain TypeScript + Vitest) | Pricing, deposits, gallery access, refunds and availability tested in one place and reused by web, admin and services |
| Database and logins | Supabase (PostgreSQL + Auth) | Standard Postgres you own; row-level security; email and Google sign-in; portable to any Postgres host |
| Photo storage | Cloudflare R2 | S3-compatible, cheap storage, free downloads, archive tier for old albums |
| Payments | Stripe | Checkout for bookings, subscriptions for storage plans |
| Upload service | Node service on Render | FTP needs an always-on server |
| Hosting | Cloudflare Workers for the website (free plan, via vinext), Cloudflare for domain, DNS and R2; Render for always-on services | Free to start, global network, zero download fees for photos; deploys from GitHub Actions |

## Database design (Sprint 1)

Migration: `supabase/migrations/20261225000000_sprint1_foundation.sql`

| Table | Purpose | Access |
|---|---|---|
| `profiles` | Name, phone, country | Owner; admin reads all |
| `user_roles` | customer / photographer / admin | Owner reads; admin manages |
| `packages` | 13 launch packages (prices in pence) | Public reads active; admin manages |
| `blocked_dates`, `extra_open_dates` | Admin control of the weekend calendar | Public reads; admin manages |
| `bookings` | Bookings with price breakdown and status | Customer reads own; created by server only |
| `agreement_versions`, `agreements` | Versioned agreement text and e-signatures | Customer reads own; signed rows cannot change |
| `group_consents` | Other adults in the group, guardian signatures | Customer reads own |
| `albums` | One per booking, with gallery access expiry | Owner reads; admin manages |

Built-in protections (tested on PostgreSQL 16):

- **No double booking:** an exclusion constraint on each booking's time range
  plus a 30 minute travel buffer rejects overlapping bookings, even if two
  customers submit at the same moment. Cancelled and expired bookings free the slot.
- **Signed agreements are locked:** a trigger blocks every change except the
  photographer's one-time countersignature.
- **Private calendars:** `busy_ranges()` gives the booking calendar start and
  end times only, never who booked.
- **Automatic accounts:** each sign-up gets a profile and the customer role.

### Database setup (once Supabase is created)

```powershell
npm install -g supabase
supabase login
supabase link --project-ref YOUR-PROJECT-REF
supabase db push          # applies supabase/migrations
# then run supabase/seed.sql in the Supabase SQL editor
```

First admin (after signing up once with your own email), in the SQL editor:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where email = 'eng.habibur.cse@gmail.com';
```

## Business rules (packages/core)

| Rule | Value |
|---|---|
| People included | 4; +£10 each up to 10 |
| Travel | own transport £0 · public transport in London £20 · outside London quoted |
| Payment | in full up to 2 hours; 30% deposit for half and full days |
| Gallery access | 30 min 14 days · 1–2 h 30 days · half day 60 · full day 90 |
| Cancellation | 48 h+ full refund · within 48 h 50% · no-show keeps the deposit |
| Availability | Sat–Sun 09:00–21:00 London time, 30 min steps, 30 min buffer, admin overrides; GMT/BST handled |
