import type { PackageDef } from "./catalog";

/** Business rules agreed in the PRD (December 2026). */
export const PRICING_RULES = {
  includedPeople: 4,
  maxPeople: 10,
  extraPersonPence: 1000,
  /** Sessions up to this length are paid in full at booking. */
  payInFullUpToMinutes: 120,
  depositRate: 0.3,
} as const;

export type TravelMode = "client_transport" | "public_transport_london" | "outside_london";

export const TRAVEL_FEES: Record<TravelMode, number | null> = {
  client_transport: 0, // client drives or pays for a taxi
  public_transport_london: 2000,
  outside_london: null, // quoted per booking
};

export interface Quote {
  packagePence: number;
  extraPeoplePence: number;
  travelPence: number | null;
  /** Total due for the booking. Excludes travel when travel still needs a quote. */
  totalPence: number;
  depositPence: number;
  balancePence: number;
  payInFull: boolean;
  travelNeedsQuote: boolean;
}

export class PricingError extends Error {}

export function quote(pkg: PackageDef, people: number, travel: TravelMode): Quote {
  if (!Number.isInteger(people) || people < 1) {
    throw new PricingError("People must be a whole number of at least 1.");
  }
  if (people > PRICING_RULES.maxPeople) {
    throw new PricingError(`Groups are limited to ${PRICING_RULES.maxPeople} people.`);
  }

  const extraPeople = Math.max(0, people - PRICING_RULES.includedPeople);
  const extraPeoplePence = extraPeople * PRICING_RULES.extraPersonPence;
  const travelPence = TRAVEL_FEES[travel];
  const totalPence = pkg.pricePence + extraPeoplePence + (travelPence ?? 0);

  const payInFull = pkg.durationMinutes <= PRICING_RULES.payInFullUpToMinutes;
  const depositPence = payInFull ? totalPence : Math.round(totalPence * PRICING_RULES.depositRate);

  return {
    packagePence: pkg.pricePence,
    extraPeoplePence,
    travelPence,
    totalPence,
    depositPence,
    balancePence: totalPence - depositPence,
    payInFull,
    travelNeedsQuote: travelPence === null,
  };
}

/** Free gallery access period, in days, by session length. */
export function galleryAccessDays(durationMinutes: number): number {
  if (durationMinutes <= 30) return 14;
  if (durationMinutes <= 120) return 30;
  if (durationMinutes <= 240) return 60;
  return 90;
}
