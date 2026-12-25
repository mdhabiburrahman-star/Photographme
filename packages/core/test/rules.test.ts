import { describe, expect, it } from "vitest";
import {
  PACKAGES,
  findPackage,
  formatGbp,
  freeSlots,
  galleryAccessDays,
  londonToUtc,
  quote,
  refundFor,
  PricingError,
} from "../src";

const pkg = (code: string) => {
  const p = findPackage(code);
  if (!p) throw new Error(`missing ${code}`);
  return p;
};

describe("catalogue", () => {
  it("has the 13 launch packages", () => {
    expect(PACKAGES).toHaveLength(13);
  });
  it("formats pounds", () => {
    expect(formatGbp(4900)).toBe("£49");
    expect(formatGbp(6870)).toBe("£68.70");
  });
});

describe("quote", () => {
  it("charges a 1 hour Basic in full with no extras", () => {
    const q = quote(pkg("basic-1h"), 2, "client_transport");
    expect(q.totalPence).toBe(7900);
    expect(q.payInFull).toBe(true);
    expect(q.depositPence).toBe(7900);
    expect(q.balancePence).toBe(0);
  });

  it("adds £10 per person above 4 and £20 London public transport", () => {
    const q = quote(pkg("basic-2h"), 6, "public_transport_london");
    expect(q.extraPeoplePence).toBe(2000);
    expect(q.travelPence).toBe(2000);
    expect(q.totalPence).toBe(13900 + 2000 + 2000);
  });

  it("takes a 30% deposit for half and full days", () => {
    const q = quote(pkg("premium-full"), 4, "client_transport");
    expect(q.payInFull).toBe(false);
    expect(q.depositPence).toBe(Math.round(47900 * 0.3));
    expect(q.depositPence + q.balancePence).toBe(47900);
  });

  it("leaves travel out of the total when it needs a quote", () => {
    const q = quote(pkg("basic-half"), 3, "outside_london");
    expect(q.travelNeedsQuote).toBe(true);
    expect(q.travelPence).toBeNull();
    expect(q.totalPence).toBe(22900);
  });

  it("rejects groups above 10 and invalid people counts", () => {
    expect(() => quote(pkg("basic-1h"), 11, "client_transport")).toThrow(PricingError);
    expect(() => quote(pkg("basic-1h"), 0, "client_transport")).toThrow(PricingError);
  });
});

describe("gallery access", () => {
  it("follows the package length", () => {
    expect(galleryAccessDays(30)).toBe(14);
    expect(galleryAccessDays(60)).toBe(30);
    expect(galleryAccessDays(120)).toBe(30);
    expect(galleryAccessDays(240)).toBe(60);
    expect(galleryAccessDays(480)).toBe(90);
  });
});

describe("refunds", () => {
  const startsAt = new Date("2027-06-12T10:00:00Z");
  const base = { startsAt, paidPence: 10000, depositPence: 3000 };

  it("refunds in full 48 hours or more before", () => {
    const r = refundFor({ ...base, cancelledAt: new Date("2027-06-10T10:00:00Z") });
    expect(r).toEqual({ rule: "full", refundPence: 10000 });
  });
  it("refunds half within 48 hours", () => {
    const r = refundFor({ ...base, cancelledAt: new Date("2027-06-11T09:00:00Z") });
    expect(r).toEqual({ rule: "half", refundPence: 5000 });
  });
  it("keeps the deposit on a no-show", () => {
    const r = refundFor({ ...base, cancelledAt: new Date("2027-06-12T10:30:00Z") });
    expect(r).toEqual({ rule: "no_show", refundPence: 7000 });
  });
});

describe("availability", () => {
  it("converts London time across the clock change", () => {
    // Saturday 27 March 2027 is GMT; Sunday 28 March 2027 is BST.
    expect(londonToUtc("2027-03-27", "09:00").toISOString()).toBe("2027-03-27T09:00:00.000Z");
    expect(londonToUtc("2027-03-28", "09:00").toISOString()).toBe("2027-03-28T08:00:00.000Z");
  });

  it("offers 30 minute steps from 09:00 that end by 21:00 on weekends", () => {
    const slots = freeSlots({ date: "2027-06-12", durationMinutes: 60, busy: [] });
    expect(slots[0]?.toISOString()).toBe("2027-06-12T08:00:00.000Z"); // 09:00 BST
    expect(slots.at(-1)?.toISOString()).toBe("2027-06-12T19:00:00.000Z"); // 20:00 start
    expect(slots).toHaveLength(23);
  });

  it("is closed on weekdays unless opened, and on blocked dates", () => {
    expect(freeSlots({ date: "2027-06-14", durationMinutes: 60, busy: [] })).toHaveLength(0);
    expect(
      freeSlots({
        date: "2027-06-14",
        durationMinutes: 60,
        busy: [],
        extraOpenDates: [{ date: "2027-06-14", open: "17:00", close: "20:00" }],
      }),
    ).toHaveLength(5);
    expect(
      freeSlots({ date: "2027-06-12", durationMinutes: 60, busy: [], blockedDates: ["2027-06-12"] }),
    ).toHaveLength(0);
  });

  it("keeps a 30 minute buffer around existing bookings", () => {
    const busy = [{ startsAt: new Date("2027-06-12T11:00:00Z"), endsAt: new Date("2027-06-12T12:00:00Z") }];
    const starts = freeSlots({ date: "2027-06-12", durationMinutes: 60, busy }).map((d) => d.toISOString());
    expect(starts).toContain("2027-06-12T09:30:00.000Z"); // ends 10:30, buffer ok
    expect(starts).not.toContain("2027-06-12T10:00:00.000Z"); // ends 11:00, inside buffer
    expect(starts).not.toContain("2027-06-12T12:00:00.000Z"); // starts right after, inside buffer
    expect(starts).toContain("2027-06-12T12:30:00.000Z");
  });
});
