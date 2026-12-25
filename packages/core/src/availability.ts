/**
 * Weekend availability in London time.
 *
 * Default: Saturday and Sunday, 09:00–21:00 Europe/London. Admin can block a
 * date or open an extra date. Slots start every 30 minutes, must finish by the
 * closing time, and keep a 30 minute travel buffer around existing bookings.
 * Clock changes (GMT/BST) are handled by converting each local time to UTC.
 */

export const TIME_ZONE = "Europe/London";
export const SLOT_STEP_MINUTES = 30;
export const TRAVEL_BUFFER_MINUTES = 30;
export const DEFAULT_HOURS = { open: "09:00", close: "21:00" } as const;

const MINUTE_MS = 60 * 1000;

export interface BusyRange {
  startsAt: Date;
  endsAt: Date;
}

export interface ExtraOpenDate {
  date: string; // YYYY-MM-DD
  open: string; // HH:MM
  close: string; // HH:MM
}

export interface AvailabilityInput {
  date: string; // YYYY-MM-DD, a London calendar date
  durationMinutes: number;
  busy: BusyRange[];
  blockedDates?: string[];
  extraOpenDates?: ExtraOpenDate[];
}

/** Offset of London from UTC, in minutes, at the given instant (0 or 60). */
function londonOffsetMinutes(instant: Date): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(instant);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((asUtc - instant.getTime()) / MINUTE_MS);
}

/** Convert a London wall-clock time on a date to the matching UTC instant. */
export function londonToUtc(date: string, time: string): Date {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const [hh, mm] = time.split(":").map(Number) as [number, number];
  const naive = Date.UTC(y, m - 1, d, hh, mm);
  let result = naive - londonOffsetMinutes(new Date(naive)) * MINUTE_MS;
  // Second pass settles times right next to a clock change.
  result = naive - londonOffsetMinutes(new Date(result)) * MINUTE_MS;
  return new Date(result);
}

function isWeekend(date: string): boolean {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return day === 0 || day === 6;
}

export function openingHours(
  date: string,
  blockedDates: string[] = [],
  extraOpenDates: ExtraOpenDate[] = [],
): { open: string; close: string } | null {
  if (blockedDates.includes(date)) return null;
  const extra = extraOpenDates.find((e) => e.date === date);
  if (extra) return { open: extra.open, close: extra.close };
  return isWeekend(date) ? { ...DEFAULT_HOURS } : null;
}

function overlaps(start: Date, end: Date, busy: BusyRange): boolean {
  const bufferMs = TRAVEL_BUFFER_MINUTES * MINUTE_MS;
  const busyStart = busy.startsAt.getTime() - bufferMs;
  const busyEnd = busy.endsAt.getTime() + bufferMs;
  return start.getTime() < busyEnd && end.getTime() > busyStart;
}

/** Free start times (UTC instants) for a session of the given length. */
export function freeSlots(input: AvailabilityInput): Date[] {
  const hours = openingHours(input.date, input.blockedDates, input.extraOpenDates);
  if (!hours) return [];

  const open = londonToUtc(input.date, hours.open).getTime();
  const close = londonToUtc(input.date, hours.close).getTime();
  const durationMs = input.durationMinutes * MINUTE_MS;
  const slots: Date[] = [];

  for (let t = open; t + durationMs <= close; t += SLOT_STEP_MINUTES * MINUTE_MS) {
    const start = new Date(t);
    const end = new Date(t + durationMs);
    if (!input.busy.some((b) => overlaps(start, end, b))) slots.push(start);
  }
  return slots;
}
