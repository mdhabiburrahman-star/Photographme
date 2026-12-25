-- Photographme — launch data (mirrors packages/core/src/catalog.ts)
-- Prices in pence. Deposit: 100% (pay in full) up to 2 hours, 30% for half and full days.
-- Gallery access: 30 min 14 days, 1–2 h 30 days, half day 60, full day 90.

insert into public.packages (code, name, type, duration_minutes, price_pence, deposit_pct, access_days, included) values
  ('basic-30m',    'Basic 30 minutes',   'basic',   30,  4900, 100, 14, 'All photos, live gallery'),
  ('basic-1h',     'Basic 1 hour',       'basic',   60,  7900, 100, 30, 'All photos, live gallery'),
  ('basic-2h',     'Basic 2 hours',      'basic',   120, 13900, 100, 30, 'All photos, live gallery'),
  ('basic-half',   'Basic half day',     'basic',   240, 22900, 30, 60, 'All photos, live gallery'),
  ('basic-full',   'Basic full day',     'basic',   480, 39900, 30, 90, 'All photos, live gallery'),
  ('premium-30m',  'Premium 30 minutes', 'premium', 30,  5900, 100, 14, 'Basic + hand-edited photos, 3 free AI variants, travel guide and route plan'),
  ('premium-1h',   'Premium 1 hour',     'premium', 60,  9900, 100, 30, 'Basic + hand-edited photos, 3 free AI variants, travel guide and route plan'),
  ('premium-2h',   'Premium 2 hours',    'premium', 120, 16900, 100, 30, 'Basic + hand-edited photos, 3 free AI variants, travel guide and route plan'),
  ('premium-half', 'Premium half day',   'premium', 240, 27900, 30, 60, 'Basic + hand-edited photos, 3 free AI variants, travel guide and route plan'),
  ('premium-full', 'Premium full day',   'premium', 480, 47900, 30, 90, 'Basic + hand-edited photos, 3 free AI variants, travel guide and route plan'),
  ('indoor-1h',    'Indoor 1 hour',      'indoor',  60,  8900, 100, 30, 'Flash or LED lighting, one venue'),
  ('indoor-2h',    'Indoor 2 hours',     'indoor',  120, 15900, 100, 30, 'Flash or LED lighting, one venue'),
  ('indoor-half',  'Indoor half day',    'indoor',  240, 25900, 30, 60, 'Flash or LED lighting, one venue')
on conflict (code) do nothing;

-- Draft agreement v1. Placeholder wording: needs review before real customers sign.
insert into public.agreement_versions (version, active, body) values (1, true, $agreement$
PHOTOGRAPHY AND GUIDING AGREEMENT (DRAFT v1 — for review)

1. Permission to photograph. You agree that the photographer may photograph you and your group during the booked session.
2. Your photos. Photos are stored in your private gallery. You control them and may delete any of them at any time.
3. Processing. Photos may be processed to create previews and, if you choose, AI variants. Originals are never changed.
4. Portfolio. The photographer may use selected photos in their portfolio only if you tick the separate portfolio box.
5. Cancellation. Free cancellation up to 48 hours before the session; 50% refund within 48 hours; the deposit is kept on a no-show; free reschedule for bad weather.
6. Travel. Travel costs are as chosen at booking: your own transport (no charge), public transport in London (£20), or outside London (quoted before booking).
7. Group members. Each adult in the group should give their own permission; a parent or guardian signs for anyone under 18.
$agreement$)
on conflict (version) do nothing;
