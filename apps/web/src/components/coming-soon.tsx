import Link from "next/link";
import { SiteFooter, SiteNav } from "@/components/site-nav";

export function ComingSoon({ title, body }: { title: string; body: string }) {
  return (
    <>
      <SiteNav />
      <main className="px-6 py-24">
        <div className="glass mx-auto max-w-[640px] rounded-[20px] p-8 text-center">
          <p className="label mb-3">In development</p>
          <h1 className="mb-3 text-4xl font-extrabold tracking-[-0.03em]">{title}</h1>
          <p className="mb-6 text-muted">{body}</p>
          <Link href="/" className="btn-ghost">
            Back to home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
