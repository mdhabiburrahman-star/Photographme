import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return <ComingSoon title="Sign in" body="Accounts with email and Google sign-in arrive in Sprint 1." />;
}
