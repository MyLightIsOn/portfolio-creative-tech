import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaperBody } from "@/components/PaperBody";
import { SiteLinks } from "@/components/SiteLinks";
import { body as trustBody } from "@/content/trust-as-resource";
import { body as designSystemsBody } from "@/content/accessible-design-systems";
import { body as loopBody } from "@/content/human-in-the-loop";
import { body as ttBody } from "@/content/tt-auditor";
import { body as axisBody } from "@/content/axis-a11y";
import { body as jewelryBody } from "@/content/jewelry-app";
import { body as mandarinBody } from "@/content/mandarin-app";
import { body as panoplyBody } from "@/content/panoply-english";
import { body as mysteryBody } from "@/content/mobile-mystery-house";
import { body as governanceBody } from "@/content/a11y-governance";
import { body as policyBody } from "@/content/ai-policy-brief";
import { body as capstoneBody } from "@/content/ai-capstone";
import { featuredProjects, pages, research, writing } from "@/lib/projects";
import { site } from "@/lib/site";
import type { Block, ProjectKind } from "@/lib/types";

/** Full text for projects that have it. Kept out of projects.ts so the home page does not ship it. */
const bodies: Record<string, Block[]> = {
  "axis-a11y": axisBody,
  "panoply-english": panoplyBody,
  "mobile-mystery-house": mysteryBody,
  "jewelry-app": jewelryBody,
  "mandarin-app": mandarinBody,
  "a11y-governance": governanceBody,
  "ai-policy-brief": policyBody,
  "ai-capstone": capstoneBody,
  "trust-as-resource": trustBody,
  "tt-auditor": ttBody,
  "accessible-design-systems": designSystemsBody,
  "human-in-the-loop": loopBody,
};

const KIND: Record<ProjectKind, string> = { github: "Project", design: "Case study", research: "Case study", paper: "Paper", capstone: "Capstone" };
const WORDS_PER_MINUTE = 230;

/** Reading time for the prose only: references and captions are not read start to finish. */
function minutesToRead(blocks: Block[]): number {
  const words = blocks
    .flatMap((block) => (block.type === "ol" || block.type === "ul" ? block.items : block.type === "p" || block.type === "h2" || block.type === "h3" || block.type === "quote" ? [block.text] : []))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function BackButton() {
  return (
    <Link href="/" className="back-button" aria-label="Back to the galaxy" title="Back to the galaxy">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
    </Link>
  );
}

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = pages.find((p) => p.id === id);
  return { title: project?.title, description: project?.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const project = pages.find((p) => p.id === id);
  if (!project) notFound();

  const body = bodies[project.id];
  // Keep readers inside the same shelf: papers lead to papers, projects to projects.
  const shelf = [featuredProjects, research, writing].find((list) => list.includes(project))!;
  const next = shelf[(shelf.indexOf(project) + 1) % shelf.length];

  return (
    <main className="case" style={{ "--tint": project.tint } as React.CSSProperties}>
      <div className="reading-progress" aria-hidden="true" />
      <div className="case-bar">
        <BackButton />
        <span className="case-owner">
          {site.name} - {site.role}
        </span>
      </div>

      <article className="case-col">
        <header className="case-head">
          <p className="kicker">
            <span>{KIND[project.kind]}</span>
            {body && <span>{minutesToRead(body)} min read</span>}
          </p>
          <h1>{project.title}</h1>
          {project.summary && <p className="summary">{project.summary}</p>}
          {project.links && project.links.length > 0 && (
            <ul className="project-links">
              {project.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </header>
        {body ? <PaperBody blocks={body} /> : <p className="soon">Case study coming soon.</p>}
      </article>

      <footer className="case-foot case-col">
        {next && next !== project && (
          <Link href={`/work/${next.id}`} className="next" style={{ "--tint": next.tint } as React.CSSProperties}>
            <span className="next-label">Next {KIND[next.kind].toLowerCase()}</span>
            <span className="next-title">{next.title}</span>
            <span className="next-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        )}
        <div className="foot-row">
          <BackButton />
          <SiteLinks />
        </div>
      </footer>
    </main>
  );
}
