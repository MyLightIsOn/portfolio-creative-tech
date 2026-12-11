"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { galaxyProjects, productDesign, research, writing } from "@/lib/projects";
import type { Project } from "@/lib/types";
import { site } from "@/lib/site";

type Props = {
  active: string | null;
  onActive: (id: string | null) => void;
  onOpen: (id: string) => void;
};

const groups = [
  { id: "code", heading: "Code", items: galaxyProjects },
  { id: "design", heading: "Product Design", items: productDesign },
  { id: "research", heading: "Research & Strategy", items: research },
  { id: "writing", heading: "Writing", items: writing },
];

export function ProjectNav({ active, onActive, onOpen }: Props) {
  // What the tap started from: focus fires before click and would hide it.
  const tap = useRef<{ touch: boolean; wasActive: boolean }>({ touch: false, wasActive: false });
  // Small screens show one group at a time; wide ones ignore this and show them all.
  const [tab, setTab] = useState(groups[0].id);
  // Wide screens show every heading, with one section open at a time. Small screens ignore this.
  const [open, setOpen] = useState<string | null>(groups[0].id);

  // A render helper, not a component: a component defined here would remount (and drop focus) every render.
  function renderList(id: string, heading: string, items: Project[]) {
    return (
      <div key={id} className={`group ${id}${open === id ? " open" : ""}`}>
        <h2>
          <button type="button" aria-expanded={open === id} aria-controls={`menu-${id}`} onClick={() => setOpen(open === id ? null : id)}>
            {heading}
          </button>
        </h2>
        {items.length === 0 && <p className="empty">Coming soon</p>}
        <ul id={`menu-${id}`} aria-label={heading} onPointerLeave={(e) => e.pointerType === "mouse" && onActive(null)}>
          {items.map((project) => (
            <li key={project.id}>
              <Link
                href={`/work/${project.id}`}
                className={active === project.id ? "active" : undefined}
                style={{ "--tint": project.tint } as React.CSSProperties}
                onPointerEnter={(e) => e.pointerType === "mouse" && onActive(project.id)}
                onPointerDown={(e) => {
                  tap.current = { touch: e.pointerType === "touch", wasActive: active === project.id };
                }}
                onFocus={() => onActive(project.id)}
                onBlur={() => onActive(null)}
                onClick={(e) => {
                  const { touch, wasActive } = tap.current;
                  tap.current = { touch: false, wasActive: false };
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  // Only projects with stars have something to show on the first tap.
                  if (touch && !wasActive && project.kind === "github") onActive(project.id);
                  else onOpen(project.id);
                }}
              >
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <>
      <header className="who">
        <h1>{site.name}</h1>
        <p className="role">{site.role}</p>
        <p className="tagline">{site.tagline}</p>
      </header>
      <div className="side" data-tab={tab}>
        <div className="tabs" role="group" aria-label="Show">
          {groups.map((group) => (
            <button key={group.id} type="button" aria-pressed={tab === group.id} onClick={() => setTab(group.id)}>
              {group.heading}
            </button>
          ))}
        </div>
        <nav aria-label="Work">{groups.map((group) => renderList(group.id, group.heading, group.items))}</nav>
        <ul className="links">
          {site.links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
