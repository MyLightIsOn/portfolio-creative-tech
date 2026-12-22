import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { darkPalette, palette, themeCss } from "@/lib/palette";
import { openGraph, site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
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
    // Dark unless the script finds that light was picked, which hydration has to be told to expect.
    <html lang="en" className={`${sans.variable} ${mono.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(palette, darkPalette) }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
