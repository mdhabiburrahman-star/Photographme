"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PACKAGES,
  PACKAGE_TYPE_INFO,
  PRICING_RULES,
  durationLabel,
  formatGbp,
  type PackageType,
} from "@photographme/core";

const TYPES: PackageType[] = ["basic", "premium", "indoor"];

export function Packages() {
  const [type, setType] = useState<PackageType>("basic");
  const list = PACKAGES.filter((p) => p.type === type);

  return (
    <section id="packages" className="border-t border-line bg-ink-2 px-6 py-[72px]">
      <div className="mx-auto max-w-[1240px]">
        <p className="label mb-2.5">02 / Packages</p>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[40px] leading-tight font-extrabold tracking-[-0.03em]">Simple prices, up to 4 people</h2>
          <div role="group" aria-label="Package type" className="glass flex gap-1.5 rounded-[10px] p-1">
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={type === t}
                onClick={() => setType(t)}
                className={`h-11 cursor-pointer rounded-[7px] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
                  type === t ? "bg-violet" : ""
                }`}
              >
                {PACKAGE_TYPE_INFO[t].label}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-5 text-[15px] text-muted">{PACKAGE_TYPE_INFO[type].summary}</p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
          {list.map((p) => {
            const payInFull = p.durationMinutes <= PRICING_RULES.payInFullUpToMinutes;
            return (
              <div key={p.code} className="glass flex flex-col gap-1.5 rounded-2xl p-5.5">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                  {durationLabel(p.durationMinutes)}
                </div>
                <div className="text-4xl font-extrabold tracking-[-0.03em]">{formatGbp(p.pricePence)}</div>
                <div className="text-[13px] text-muted">
                  {payInFull ? "Pay in full at booking" : "30% deposit, rest on the day"}
                </div>
                <Link href={`/book?package=${p.code}`} className="btn-primary mt-2.5 !shadow-none">
                  Choose
                </Link>
              </div>
            );
          })}
        </div>
        <p className="mt-4.5 text-[13px] text-faint">
          Travel: your car or taxi, no charge · public transport in London £20 · outside London at cost, quoted
          first. Extra person £10.
        </p>
      </div>
    </section>
  );
}
