import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Book a session" };

export default function BookPage() {
  return <ComingSoon title="Book a session" body="The booking flow (package, weekend slot, travel, agreement) arrives in Sprint 1." />;
}
