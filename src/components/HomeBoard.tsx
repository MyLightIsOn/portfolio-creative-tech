"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import type { Skyline } from "@/lib/skyline";
import { SkylineCanvas } from "./SkylineCanvas";

/** What the four projects show between them, for the moving strip. */
const strip = [...new Set(projects.flatMap((p) => (p.discipline ? [p.discipline] : [])))];

function Strip({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden}>
      {strip.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** The hero, the skyline and the project list. They share one piece of state: the project being pointed at. */
export function HomeBoard({ skyline }: { skyline: Skyline | null }) {
  const [active, setActive] = useState<string | null>(null);
  const lit = active && skyline?.byProject[active] ? active : null;

  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <h1 className="shout">
            <span className="line">
              <span>I design it.</span>
            </span>
            <span className="line">
              <span>
                Then I <em>build it.</em>
              </span>
            </span>
          </h1>
          <div className="hero-meta">
            <p className="label">
              <i className="sq" aria-hidden="true" />
              {site.role}
            </p>
            <p className="lede">Product design, front-end engineering, accessibility and AI systems. Four projects below, each labeled with what it shows.</p>
            <a href="#work" className="jump">
              Selected work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        {skyline && <SkylineCanvas data={skyline} highlight={lit} />}
      </section>

      <div className="strip">
        <div className="strip-run">
          <Strip />
          <Strip hidden />
        </div>
      </div>

      <section className="band" id="work" aria-labelledby="work-heading">
        <div className="band-head">
          <h2 id="work-heading">Selected work</h2>
          <p>{skyline ? "Point at a project to light up its commits above" : "Four projects"}</p>
          <span>({String(projects.length).padStart(2, "0")})</span>
        </div>
        <ol className="work" onPointerLeave={() => setActive(null)}>
          {projects.map((project, i) => (
            <li key={project.id} className={active === project.id ? "on" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(project.id)}>
              <span className="num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="what">
                <h3>
                  <Link href={`/work/${project.id}`} onFocus={() => setActive(project.id)} onBlur={() => setActive(null)}>
                    {project.title}
                  </Link>
                </h3>
                <p className="disc">{project.discipline}</p>
              </div>
              <div className="more">
                <p>{project.blurb}</p>
                <ul className="chips">
                  {project.placeholder && <li className="draft">Write-up in progress</li>}
                  {project.skills?.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
              <span className="go" aria-hidden="true">
                ↗
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
