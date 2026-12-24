import type { Metadata } from "next";
import { ResumeTimeline } from "@/components/ResumeTimeline";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { EDUCATION } from "@/lib/resume";
import "./resume.css";

export const metadata: Metadata = { title: "Résumé", description: "What Lawrence Moore did at each job: design, engineering, leading and teaching." };

export default function Resume() {
  return (
    <main className="home r-page">
      <SiteHeader />
      <header className="page-head r-head">
        <h1 className="shout">Résumé</h1>
        <p>My titles don't reflect the hands-on work I was doing, so I designed this diagram to highlight that work. Pick a job to see my part in it.</p>
      </header>
      <ResumeTimeline />
      <section aria-labelledby="education">
        <div className="band-head">
          <h2 id="education">Education</h2>
        </div>
        <ul className="r-school">
          {EDUCATION.map((e) => (
            <li key={e.degree}>
              <strong>{e.degree}</strong>
              <span>{e.school}</span>
              <span className="label">{e.date}</span>
            </li>
          ))}
        </ul>
      </section>
      <SiteFooter />
    </main>
  );
}
