import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return <ComingSoon title="Terms" body="The terms of service will be published before launch." />;
}
