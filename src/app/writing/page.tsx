import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WritingList } from "@/components/WritingList";

export const metadata: Metadata = { title: "Writing", description: "Four research articles on AI, trust and accessibility." };

export default function Writing() {
  return (
    <main className="home">
      <SiteHeader current="Writing" />
      <header className="page-head">
        <p className="label">
          <i className="sq" aria-hidden="true" /> Four research articles
        </p>
        <h1 className="shout">Writing</h1>
      </header>
      <section className="band" aria-label="Articles">
        <WritingList level="h2" />
      </section>
      <SiteFooter />
    </main>
  );
}
