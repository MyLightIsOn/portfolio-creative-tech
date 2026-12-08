"use client";

import Link from "next/link";
import { useRef } from "react";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Props = {
  active: string | null;
  onActive: (id: string | null) => void;
  onOpen: (id: string) => void;
};

export function ProjectNav({ active, onActive, onOpen }: Props) {
  // What the tap started from: focus fires before click and would hide it.
  const tap = useRef<{ touch: boolean; wasActive: boolean }>({ touch: false, wasActive: false });

  return (
    <>
      <header className="who">
        <h1>{site.name}</h1>
        <p>{site.role}</p>
        <p className="tagline">{site.tagline}</p>
      </header>
      <div className="side">
        <nav aria-label="Projects">
          <ul onPointerLeave={(e) => e.pointerType === "mouse" && onActive(null)}>
            {projects.map((project) => (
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
                    if (touch && !wasActive) onActive(project.id);
                    else onOpen(project.id);
                  }}
                >
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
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
