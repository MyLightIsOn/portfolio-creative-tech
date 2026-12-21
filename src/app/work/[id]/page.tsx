import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaperBody } from "@/components/PaperBody";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { bodies, minutesToRead } from "@/content";
import { KIND, pages, projects, writing } from "@/lib/projects";
import { openGraph } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = pages.find((p) => p.id === id);
  return { title: project?.title, description: project?.summary, openGraph: { ...openGraph, type: "article" } };
}

export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const project = pages.find((p) => p.id === id);
  if (!project) notFound();

  const body = bodies[project.id];
  // Keep readers inside the same shelf: papers lead to papers, projects to projects.
  const paper = project.kind === "paper";
  const shelf = paper ? writing : projects;
  const position = shelf.indexOf(project);
  const next = shelf[(position + 1) % shelf.length];

  return (
    <main className="case">
      <div className="reading-progress" aria-hidden="true" />
      <SiteHeader current={paper ? "Writing" : "Work"} />

      <header className="case-head">
        <p className="crumbs">
          <Link href={paper ? "/writing" : "/#work"}>
            <span aria-hidden="true">←</span> {paper ? "All writing" : "All work"}
          </Link>
          <span>
            {KIND[project.kind]} {String(position + 1).padStart(2, "0")}/{String(shelf.length).padStart(2, "0")}
          </span>
          {body && !project.placeholder && <span>{minutesToRead(body)} min read</span>}
        </p>
        <h1 className={project.title.length > 30 ? "long" : undefined}>{project.title}</h1>
        <div className="case-intro">
          <div className="facts">
            <p className="disc">{project.discipline ?? "Research article"}</p>
            {project.skills && (
              <ul className="chips">
                {project.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            )}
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
          </div>
          {project.summary && <p className="summary">{project.summary}</p>}
        </div>
      </header>

      <article className="case-col">
        {project.placeholder && (
          <p className="draft-note">
            <strong>Placeholder.</strong> This case study is not written yet. What follows is an outline.
          </p>
        )}
        {body ? <PaperBody blocks={body} /> : <p className="draft-note">Case study coming soon.</p>}
      </article>

      {next && next !== project && (
        <Link href={`/work/${next.id}`} className="next">
          <span className="next-label">Next {KIND[next.kind].toLowerCase()}</span>
          <span className={`next-title${next.title.length > 30 ? " long" : ""}`}>{next.title}</span>
          {next.discipline && <span className="next-disc">{next.discipline}</span>}
          <span className="next-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      )}
      <SiteFooter />
    </main>
  );
}
