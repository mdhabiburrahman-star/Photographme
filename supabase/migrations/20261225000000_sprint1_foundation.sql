-- Photographme — Sprint 1 foundation schema
-- Database: Supabase (PostgreSQL). Run with the Supabase CLI: `supabase db push`.
-- Every table has row-level security (RLS). Roles live only in user_roles.
-- Bookings and agreements are written by the server (service role) so prices
-- and signatures cannot be tampered with from the browser.

create extension if not exists btree_gist;

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------
create type public.app_role as enum ('customer', 'photographer', 'admin');
create type public.package_type as enum ('basic', 'premium', 'indoor');
create type public.travel_mode as enum ('client_transport', 'public_transport_london', 'outside_london');
create type public.booking_status as enum (
  'pending_payment', 'quote_needed', 'confirmed', 'completed', 'cancelled', 'expired'
);

-- ---------------------------------------------------------------------------
-- People and roles
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  country text,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

-- Role check used by policies. SECURITY DEFINER so it can read user_roles
-- without recursive RLS checks.
create or replace function public.has_role(check_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = check_role
  );
$$;

-- New sign-ups get a profile and the customer role.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  insert into public.user_roles (user_id, role) values (new.id, 'customer');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Catalogue and availability
-- ---------------------------------------------------------------------------
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  type public.package_type not null,
  duration_minutes integer not null check (duration_minutes > 0),
  price_pence integer not null check (price_pence >= 0),
  deposit_pct integer not null check (deposit_pct between 0 and 100),
  access_days integer not null check (access_days > 0),
  included text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.blocked_dates (
  date date primary key,
  reason text
);

create table public.extra_open_dates (
  date date primary key,
  open_time time not null,
  close_time time not null check (close_time > open_time)
);

-- ---------------------------------------------------------------------------
-- Bookings
-- ---------------------------------------------------------------------------
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users (id),
  photographer_id uuid references auth.users (id),
  package_id uuid not null references public.packages (id),
  starts_at timestamptz not null,
  ends_at timestamptz not null check (ends_at > starts_at),
  people integer not null check (people between 1 and 10),
  meeting_point text not null,
  notes text,
  travel_mode public.travel_mode not null,
  travel_pence integer, -- null while an outside-London quote is pending
  package_pence integer not null,
  extra_people_pence integer not null default 0,
  total_pence integer not null,
  deposit_pence integer not null,
  balance_pence integer not null,
  status public.booking_status not null default 'pending_payment',
  hold_expires_at timestamptz, -- unpaid bookings hold the slot for 24 hours
  created_at timestamptz not null default now(),
  -- The 30 minute travel buffer is added after each booking's end, so two
  -- bookings can never sit closer than 30 minutes, even when made at once.
  -- Filled by the set_booking_slot trigger below.
  slot tstzrange not null,
  constraint bookings_no_overlap exclude using gist (slot with &&)
    where (status not in ('cancelled', 'expired'))
);

create or replace function public.set_booking_slot()
returns trigger
language plpgsql
as $$
begin
  new.slot := tstzrange(new.starts_at, new.ends_at + interval '30 minutes', '[)');
  return new;
end;
$$;

create trigger bookings_set_slot
  before insert or update of starts_at, ends_at on public.bookings
  for each row execute function public.set_booking_slot();

create index bookings_customer_idx on public.bookings (customer_id);
create index bookings_starts_idx on public.bookings (starts_at);

-- Busy times for the booking calendar: start and end only, never who booked.
create or replace function public.busy_ranges(range_start timestamptz, range_end timestamptz)
returns table (starts_at timestamptz, ends_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select b.starts_at, b.ends_at
  from public.bookings b
  where b.status not in ('cancelled', 'expired')
    and b.starts_at < range_end
    and b.ends_at > range_start;
$$;

-- ---------------------------------------------------------------------------
-- Agreements (e-signature)
-- ---------------------------------------------------------------------------
create table public.agreement_versions (
  version integer primary key,
  body text not null,
  active boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.agreements (
  booking_id uuid primary key references public.bookings (id) on delete cascade,
  version integer not null references public.agreement_versions (version),
  client_name_typed text not null,
  client_signed_at timestamptz not null default now(),
  client_ip inet,
  portfolio_permission boolean not null default false,
  photographer_signed_at timestamptz
);

-- A signed agreement cannot change. The only later update allowed is the
-- photographer's countersignature, set once.
create or replace function public.protect_signed_agreement()
returns trigger
language plpgsql
as $$
begin
  if old.photographer_signed_at is null
     and new.photographer_signed_at is not null
     and (new.booking_id, new.version, new.client_name_typed, new.client_signed_at,
          new.client_ip, new.portfolio_permission)
       is not distinct from
         (old.booking_id, old.version, old.client_name_typed, old.client_signed_at,
          old.client_ip, old.portfolio_permission)
  then
    return new;
  end if;
  raise exception 'Signed agreements cannot be changed';
end;
$$;

create trigger agreements_immutable
  before update on public.agreements
  for each row execute function public.protect_signed_agreement();

create table public.group_consents (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  name text not null,
  email text,
  signed_at timestamptz,
  guardian_for text -- name of the minor this adult signs for, if any
);

-- ---------------------------------------------------------------------------
-- Albums (photo storage itself is Cloudflare R2, Sprint 3)
-- ---------------------------------------------------------------------------
create table public.albums (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid unique references public.bookings (id) on delete set null,
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  access_expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.packages enable row level security;
alter table public.blocked_dates enable row level security;
alter table public.extra_open_dates enable row level security;
alter table public.bookings enable row level security;
alter table public.agreement_versions enable row level security;
alter table public.agreements enable row level security;
alter table public.group_consents enable row level security;
alter table public.albums enable row level security;

-- profiles
create policy "profiles: read own" on public.profiles
  for select using (id = auth.uid() or public.has_role('admin'));
create policy "profiles: update own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- user_roles: read own; only admin changes roles
create policy "roles: read own" on public.user_roles
  for select using (user_id = auth.uid() or public.has_role('admin'));
create policy "roles: admin manages" on public.user_roles
  for all using (public.has_role('admin')) with check (public.has_role('admin'));

-- packages and dates: everyone reads; admin edits
create policy "packages: public read active" on public.packages
  for select using (active or public.has_role('admin'));
create policy "packages: admin manages" on public.packages
  for all using (public.has_role('admin')) with check (public.has_role('admin'));

create policy "blocked dates: public read" on public.blocked_dates for select using (true);
create policy "blocked dates: admin manages" on public.blocked_dates
  for all using (public.has_role('admin')) with check (public.has_role('admin'));

create policy "extra dates: public read" on public.extra_open_dates for select using (true);
create policy "extra dates: admin manages" on public.extra_open_dates
  for all using (public.has_role('admin')) with check (public.has_role('admin'));

-- bookings: customers read their own; admin reads and updates all.
-- Inserts and cancellations go through server code with the service role.
create policy "bookings: read own" on public.bookings
  for select using (customer_id = auth.uid() or public.has_role('admin'));
create policy "bookings: admin updates" on public.bookings
  for update using (public.has_role('admin')) with check (public.has_role('admin'));

-- agreements
create policy "agreement versions: read active" on public.agreement_versions
  for select using (active or public.has_role('admin'));
create policy "agreement versions: admin manages" on public.agreement_versions
  for all using (public.has_role('admin')) with check (public.has_role('admin'));

create policy "agreements: read own" on public.agreements
  for select using (
    public.has_role('admin')
    or exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
  );

create policy "group consents: read own" on public.group_consents
  for select using (
    public.has_role('admin')
    or exists (select 1 from public.bookings b where b.id = booking_id and b.customer_id = auth.uid())
  );

-- albums
create policy "albums: read own" on public.albums
  for select using (owner_id = auth.uid() or public.has_role('admin'));
create policy "albums: admin manages" on public.albums
  for all using (public.has_role('admin')) with check (public.has_role('admin'));

-- Busy times are safe to share; nothing else about bookings is.
grant execute on function public.busy_ranges(timestamptz, timestamptz) to anon, authenticated;
