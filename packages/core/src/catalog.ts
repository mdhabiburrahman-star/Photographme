/**
 * Launch package catalogue.
 *
 * The database (table `packages`) is the source of truth at runtime; this list
 * mirrors the seed in supabase/seed.sql so the rules can be tested and so the
 * website can render before the database is connected. Keep both in step.
 *
 * Money is always held in pence (integers) to avoid rounding errors.
 */

export type PackageType = "basic" | "premium" | "indoor";

export interface PackageDef {
  code: string;
  name: string;
  type: PackageType;
  durationMinutes: number;
  pricePence: number;
}

const MIN = { m30: 30, h1: 60, h2: 120, half: 240, full: 480 } as const;

export const PACKAGES: readonly PackageDef[] = [
  { code: "basic-30m", name: "Basic 30 minutes", type: "basic", durationMinutes: MIN.m30, pricePence: 4900 },
  { code: "basic-1h", name: "Basic 1 hour", type: "basic", durationMinutes: MIN.h1, pricePence: 7900 },
  { code: "basic-2h", name: "Basic 2 hours", type: "basic", durationMinutes: MIN.h2, pricePence: 13900 },
  { code: "basic-half", name: "Basic half day", type: "basic", durationMinutes: MIN.half, pricePence: 22900 },
  { code: "basic-full", name: "Basic full day", type: "basic", durationMinutes: MIN.full, pricePence: 39900 },
  { code: "premium-30m", name: "Premium 30 minutes", type: "premium", durationMinutes: MIN.m30, pricePence: 5900 },
  { code: "premium-1h", name: "Premium 1 hour", type: "premium", durationMinutes: MIN.h1, pricePence: 9900 },
  { code: "premium-2h", name: "Premium 2 hours", type: "premium", durationMinutes: MIN.h2, pricePence: 16900 },
  { code: "premium-half", name: "Premium half day", type: "premium", durationMinutes: MIN.half, pricePence: 27900 },
  { code: "premium-full", name: "Premium full day", type: "premium", durationMinutes: MIN.full, pricePence: 47900 },
  { code: "indoor-1h", name: "Indoor 1 hour", type: "indoor", durationMinutes: MIN.h1, pricePence: 8900 },
  { code: "indoor-2h", name: "Indoor 2 hours", type: "indoor", durationMinutes: MIN.h2, pricePence: 15900 },
  { code: "indoor-half", name: "Indoor half day", type: "indoor", durationMinutes: MIN.half, pricePence: 25900 },
];

export const PACKAGE_TYPE_INFO: Record<PackageType, { label: string; summary: string }> = {
  basic: {
    label: "Basic",
    summary: "All your photos as full-size files, live gallery and free access period.",
  },
  premium: {
    label: "Premium",
    summary:
      "Everything in Basic plus hand-edited photos, 3 free AI variants and the travel guide with a route plan.",
  },
  indoor: {
    label: "Indoor",
    summary: "Hotels, homes, venues and events, with flash or LED lighting. You arrange venue permission.",
  },
};

export function findPackage(code: string): PackageDef | undefined {
  return PACKAGES.find((p) => p.code === code);
}

export function durationLabel(minutes: number): string {
  if (minutes === 240) return "Half day, 4 hours";
  if (minutes === 480) return "Full day, 8 hours";
  if (minutes < 60) return `${minutes} minutes`;
  const hours = minutes / 60;
  return hours === 1 ? "1 hour" : `${hours} hours`;
}

export function formatGbp(pence: number): string {
  const pounds = pence / 100;
  return Number.isInteger(pounds) ? `£${pounds}` : `£${pounds.toFixed(2)}`;
}
