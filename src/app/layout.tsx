import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { PaletteSwitcher } from "@/components/PaletteSwitcher";
import { palette, paletteVars } from "@/lib/palette";
import { openGraph, site } from "@/lib/site";
import "./globals.css";
import "./diagrams.css";

// The width axis is what lets the headlines run condensed. No italic file: the few slanted
// lines in the diagrams are slanted by the browser, which saves 90 KB on every page.
const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { ...openGraph, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} style={paletteVars(palette) as React.CSSProperties}>
      <body>
        {children}
        {process.env.NODE_ENV === "development" && <PaletteSwitcher />}
        <Analytics />
      </body>
    </html>
  );
}
