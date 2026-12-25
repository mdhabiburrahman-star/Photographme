import Image from "next/image";
import Link from "next/link";
import { PACKAGES, formatGbp } from "@photographme/core";
import { SiteFooter, SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/home/hero";
import { Packages } from "@/components/home/packages";
import momentThames from "../../public/images/moment-thames.jpg";
import momentBigBen from "../../public/images/moment-bigben.jpg";
import momentTowerBridge from "../../public/images/moment-towerbridge.jpg";

const steps = [
  ["Book and sign online", "Pick a package and a weekend slot, sign the short agreement on your phone, pay securely."],
  ["Explore with your guide", "A route planned for today's weather, light and season, with safety and transport tips."],
  ["Pose with confidence", "The pose coach on your phone shows where to stand and how to pose at every spot."],
  ["Photos live in your vault", "Each shot uploads within minutes. Download, share, or keep them safe with a storage plan."],
] as const;

const moments = [
  { src: momentThames, alt: "By the Thames with Big Ben behind" },
  { src: momentBigBen, alt: "Smiling in front of Big Ben" },
  { src: momentTowerBridge, alt: "Tower Bridge from London Bridge" },
];

export default function HomePage() {
  const fromPrice = formatGbp(Math.min(...PACKAGES.map((p) => p.pricePence)));

  return (
    <>
      <SiteNav />
      <main>
        <Hero fromPrice={fromPrice} />

        <section className="border-t border-line px-6 py-[72px]">
          <div className="mx-auto max-w-[1240px]">
            <p className="label mb-2.5">01 / How it works</p>
            <h2 className="mb-8 text-[40px] leading-tight font-extrabold tracking-[-0.03em]">
              From booking to your photos in four steps
            </h2>
            <ol className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
              {steps.map(([title, body], i) => (
                <li key={title} className="glass rounded-2xl p-5.5">
                  <div className="font-mono text-xs text-violet-soft">STEP {i + 1}</div>
                  <h3 className="mt-2 mb-1.5 text-[19px] font-bold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Packages />

        <section id="guide" className="border-t border-line px-6 py-[72px]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-10">
            <div className="min-w-0 flex-[1_1_420px]">
              <p className="label mb-2.5">03 / Travel guide</p>
              <h2 className="mb-3.5 text-[40px] leading-tight font-extrabold tracking-[-0.03em]">
                Skip the tourist map. Follow the light.
              </h2>
              <p className="mb-5 text-base leading-relaxed text-muted">
                The guide ranks London&apos;s best photo spots for today&apos;s weather, time and season, shows exactly
                where to stand, and walks you there on a 3D map. Free to browse; included with every booking.
              </p>
              <ul className="mb-5.5 flex flex-wrap gap-2 font-mono text-xs">
                {["Sunny · Cloudy · Rainy", "Morning · Golden hour · Night", "All four seasons"].map((c) => (
                  <li key={c} className="rounded-lg border border-line-strong px-3 py-2">
                    {c}
                  </li>
                ))}
              </ul>
              <span className="btn-ghost cursor-default opacity-70">Guide coming soon</span>
            </div>
            <div className="grid min-w-0 flex-[1_1_420px] grid-cols-2 gap-3">
              {[
                { src: momentBigBen, label: "Westminster · Day" },
                { src: momentTowerBridge, label: "Tower Bridge · Day" },
              ].map((m) => (
                <div key={m.label} className="relative aspect-[4/5] overflow-hidden rounded-[14px] border border-line">
                  <Image src={m.src} alt={m.label} fill sizes="(max-width: 900px) 50vw, 300px" className="object-cover" />
                  <span className="absolute bottom-2.5 left-2.5 rounded-md bg-ink/80 px-2 py-1 font-mono text-[11px]">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-ink-2 px-6 py-[72px]">
          <div className="mx-auto max-w-[1240px]">
            <p className="label mb-2.5">04 / Real moments</p>
            <h2 className="mb-2 text-[40px] leading-tight font-extrabold tracking-[-0.03em]">
              Real photos, as they happened
            </h2>
            <p className="mb-6 text-base text-muted">No filters, no fakes. Your session will add to this wall.</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
              {moments.map((m) => (
                <div key={m.alt} className="relative aspect-square overflow-hidden rounded-[14px] border border-line">
                  <Image src={m.src} alt={m.alt} fill sizes="(max-width: 900px) 50vw, 300px" className="object-cover" />
                </div>
              ))}
              <div className="flex aspect-square items-center justify-center rounded-[14px] border border-dashed border-line-strong bg-[#15122a] font-mono text-xs text-faint">
                Your first client shoot
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line px-6 py-[72px]">
          <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-4">
            <div id="vault" className="glass rounded-[20px] p-7.5">
              <p className="label mb-2.5">05 / Private vault</p>
              <h2 className="mb-2.5 text-[32px] leading-tight font-extrabold tracking-[-0.03em]">
                Lose your phone, keep your memories
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-muted">
                Your photos stored in your own private vault, reachable from anywhere. Share albums with your group,
                download any time, delete whenever you choose.
              </p>
              <p className="text-[15px]">
                <strong>Storage plans coming soon</strong>
              </p>
            </div>
            <div id="studio" className="rounded-[20px] border border-violet-deep bg-violet/10 p-7.5">
              <p className="label mb-2.5">06 / AI studio</p>
              <h2 className="mb-2.5 text-[32px] leading-tight font-extrabold tracking-[-0.03em]">
                Turn your favourite shot into art
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-muted">
                Oil painting, watercolour, vintage film or cinematic night versions of your own photos. Originals are
                never changed.
              </p>
              <p className="text-[15px]">
                <strong>Coming soon</strong>
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-ink-2 px-6 py-20 text-center">
          <h2 className="mb-3 text-[clamp(32px,5vw,52px)] font-extrabold tracking-[-0.04em]">Plan your London day</h2>
          <p className="mx-auto mb-6.5 max-w-[560px] text-[17px] text-muted">
            Weekend sessions across London. Tell me your dates and I&apos;ll plan a route timed to the light.
          </p>
          <Link href="/#packages" className="btn-primary">
            Book a session
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
