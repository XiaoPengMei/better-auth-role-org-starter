import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";

import { SiteNav } from "@/components/site-nav";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Better Auth Role/Org Starter",
  description:
    "A narrow Better Auth + Drizzle starter proving admin/member role gating for organizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body>
        <SiteNav />
        <main className="page-shell">{children}</main>
      </body>
    </html>
  );
}
