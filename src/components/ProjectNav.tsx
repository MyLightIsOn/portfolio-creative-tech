"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { featuredProjects, research, writing } from "@/lib/projects";
import type { Project } from "@/lib/types";
import { site } from "@/lib/site";
import { SiteLinks } from "./SiteLinks";

type Props = {
  active: string | null;
  onActive: (id: string | null) => void;
  onOpen: (id: string) => void;
};

const groups = [
  { id: "projects", heading: "Projects", tab: "Projects", items: featuredProjects },
  { id: "research", heading: "Research & Strategy", tab: "Research", items: research },
  { id: "writing", heading: "Writing", tab: "Writing", items: writing },
];

/** Phones only: the links at the foot of the list get a tab of their own. */
const tabs = [...groups, { id: "contact", tab: "Contact" }];

const onPhone = () => window.matchMedia("(max-width: 720px)").matches;

export function ProjectNav({ active, onActive, onOpen }: Props) {
  // What the tap started from: focus fires before click and would hide it.
  const tap = useRef<{ touch: boolean; wasActive: boolean }>({ touch: false, wasActive: false });
  // Small screens start with the menu closed and open one tab at a time; wide ones ignore this and show every group.
  const [tab, setTab] = useState<string | null>(null);
  const side = useRef<HTMLDivElement>(null);
  // Wide screens show every heading, with one section open at a time. Small screens ignore this.
  const [open, setOpen] = useState<string | null>(groups[0].id);

  useEffect(() => {
    if (!tab) return;
    const outside = (e: PointerEvent) => !side.current!.contains(e.target as Node) && setTab(null);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !onPhone()) return;
      side.current!.querySelector<HTMLElement>(`[data-for="${tab}"]`)?.focus();
      setTab(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [tab]);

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
                  // Larger touch screens light up a project's stars on the first tap; phones go straight in.
                  if (touch && !wasActive && project.kind === "github" && !onPhone()) return onActive(project.id);
                  // Closes the phone menu, so the flight to the stars is in view.
                  setTab(null);
                  onOpen(project.id);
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
      <div ref={side} className="side" data-tab={tab ?? undefined}>
        <div className="tabs" role="group" aria-label="Menu">
          {tabs.map((item) => (
            <button key={item.id} type="button" data-for={item.id} aria-expanded={tab === item.id} onClick={() => setTab(tab === item.id ? null : item.id)}>
              {item.tab}
            </button>
          ))}
        </div>
        <nav aria-label="Work">{groups.map((group) => renderList(group.id, group.heading, group.items))}</nav>
        <SiteLinks />
      </div>
    </>
  );
}
