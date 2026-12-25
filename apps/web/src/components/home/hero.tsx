"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import portraitDay from "../../../public/images/portrait-day.jpg";
import portraitNight from "../../../public/images/portrait-night.jpg";

const views = {
  day: { image: portraitDay, place: "Westminster Bridge", alt: "Habibur with his camera on Westminster Bridge" },
  night: { image: portraitNight, place: "Tower Bridge at night", alt: "Habibur with his camera by Tower Bridge at night" },
} as const;

type View = keyof typeof views;

export function Hero({ fromPrice }: { fromPrice: string }) {
  const [view, setView] = useState<View>("day");
  const current = views[view];

  return (
    <header id="top" className="bg-ink-2 px-6 pt-16 pb-16 md:pt-20">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12">
        <div className="min-w-0 flex-[1_1_460px]">
          <p className="inline-flex rounded-full border border-violet-deep bg-violet/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-violet-soft">
            London · Saturdays and Sundays
          </p>
          <h1 className="mt-5 mb-5 text-[clamp(40px,6vw,72px)] leading-[0.98] font-extrabold tracking-[-0.04em]">
            Your London guide.
            <br />
            <span className="text-violet-soft">Your photographer.</span>
            <br />
            One person.
          </h1>
          <p className="mb-7 max-w-[520px] text-lg leading-relaxed text-muted">
            I walk you to London&apos;s best spots for today&apos;s light and weather, show you how to pose, and
            your photos land in your private vault while we shoot.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#packages" className="btn-primary">
              Book a session
            </Link>
            <Link href="/#guide" className="btn-ghost">
              Open the travel guide
            </Link>
          </div>
          <dl className="mt-9 flex flex-wrap gap-7">
            {[
              [`From ${fromPrice}`, "30-minute shoot"],
              ["Minutes", "Photos live in your vault"],
              ["Yours", "You control every photo"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-extrabold">{value}</dd>
                <dd className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-[4/5] min-w-0 max-w-[560px] flex-[1_1_440px] overflow-hidden rounded-[22px] border border-line-strong shadow-[0_0_60px_rgb(139_92_246/0.25)]">
          <Image
            src={current.image}
            alt={current.alt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 560px"
            className="object-cover"
          />
          <span className="absolute top-3.5 left-3.5 rounded-md bg-ink/75 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em]">
            Edited portrait · {current.place}
          </span>
          <div role="group" aria-label="Day or night" className="absolute right-3.5 bottom-3.5 left-3.5 flex gap-2">
            {(Object.keys(views) as View[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`h-11 flex-1 cursor-pointer rounded-lg border font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
                  view === v ? "border-violet bg-violet" : "border-line-strong bg-ink/75"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
