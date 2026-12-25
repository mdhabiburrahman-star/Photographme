import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Photographme — Your London guide and photographer",
    template: "%s · Photographme",
  },
  description:
    "Book a London travel guide and photographer in one. Best spots for today's light, posing help, and your photos live in your private vault while you shoot.",
  openGraph: {
    title: "Photographme — Your London guide and photographer",
    description: "Travel guide and photographer in one, with a private photo vault.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="h-full antialiased">
      <body className="min-h-full bg-ink text-text">{children}</body>
    </html>
  );
}
