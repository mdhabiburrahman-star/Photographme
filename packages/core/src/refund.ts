/**
 * Cancellation policy (PRD, December 2026):
 * - Free cancellation up to 48 hours before the session: full refund.
 * - Within 48 hours: 50% refund of what was paid.
 * - No-show (after the start time): what was paid minus the deposit.
 *   For sessions paid in full, the deposit is the whole amount, so nothing back.
 * - Bad weather: free reschedule (not a refund), decided by the photographer.
 */

const HOUR_MS = 60 * 60 * 1000;
export const FREE_CANCELLATION_HOURS = 48;

export type RefundRule = "full" | "half" | "no_show";

export interface RefundResult {
  rule: RefundRule;
  refundPence: number;
}

export function refundFor(params: {
  startsAt: Date;
  cancelledAt: Date;
  paidPence: number;
  depositPence: number;
}): RefundResult {
  const { startsAt, cancelledAt, paidPence, depositPence } = params;
  const hoursBefore = (startsAt.getTime() - cancelledAt.getTime()) / HOUR_MS;

  if (hoursBefore >= FREE_CANCELLATION_HOURS) {
    return { rule: "full", refundPence: paidPence };
  }
  if (hoursBefore > 0) {
    return { rule: "half", refundPence: Math.floor(paidPence / 2) };
  }
  return { rule: "no_show", refundPence: Math.max(0, paidPence - depositPence) };
}
