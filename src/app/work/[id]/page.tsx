import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaperBody } from "@/components/PaperBody";
import { body as trustBody } from "@/content/trust-as-resource";
import { body as designSystemsBody } from "@/content/accessible-design-systems";
import { body as loopBody } from "@/content/human-in-the-loop";
import { body as ttBody } from "@/content/tt-auditor";
import { projects } from "@/lib/projects";
import type { Block } from "@/lib/types";

/** Full text for projects that have it. Kept out of projects.ts so the home page does not ship it. */
const bodies: Record<string, Block[]> = {
  "trust-as-resource": trustBody,
  "tt-auditor": ttBody,
  "accessible-design-systems": designSystemsBody,
  "human-in-the-loop": loopBody,
};

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: projects.find((p) => p.id === id)?.title };
}

export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <main className="case">
      <Link href="/">← Back to the galaxy</Link>
      <h1 style={{ color: project.tint }}>{project.title}</h1>
      {project.summary && <p className="summary">{project.summary}</p>}
      {project.links && project.links.length > 0 && (
        <ul className="project-links">
          {project.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} style={{ color: project.tint }}>
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      )}
      {bodies[project.id] ? <PaperBody blocks={bodies[project.id]} /> : <p>Case study coming soon.</p>}
    </main>
  );
}
