import Link from "next/link";

const links = [
  { href: "/#packages", label: "Book" },
  { href: "/#guide", label: "Guide" },
  { href: "/#vault", label: "Vault" },
  { href: "/#studio", label: "Studio" },
];

export function SiteNav() {
  return (
    <nav aria-label="Main" className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex min-h-[60px] max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          Photographme
        </Link>
        <div className="flex flex-wrap gap-5 font-mono text-xs uppercase tracking-[0.1em]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-3 text-faint hover:text-text">
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="/sign-in" className="btn-primary !min-h-[40px] !px-4 !text-xs !shadow-none">
          Sign in
        </Link>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-6 py-7">
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
        <div>© {2026} Photographme · photographofme.com</div>
        <div className="flex gap-5">
          <Link href="/privacy" className="hover:text-text">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-text">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
