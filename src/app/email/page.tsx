import type { Metadata } from "next";
import { EmailPanel } from "@/components/EmailPanel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Email" };

export default function Email() {
  return (
    <main className="home">
      <SiteHeader current="Email" />
      <header className="page-head">
        <p className="label">
          <i className="sq" aria-hidden="true" /> Roles, projects, questions
        </p>
        <h1 className="shout">Email me</h1>
      </header>
      <EmailPanel />
      <SiteFooter shout={false} />
    </main>
  );
}
