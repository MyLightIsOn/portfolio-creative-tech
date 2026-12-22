import Link from "next/link";
import { projects } from "@/lib/projects";
import type { Skyline } from "@/lib/skyline";
import { BuildIt } from "./BuildIt";
import { DesignIt } from "./DesignIt";
import { SkylineCanvas } from "./SkylineCanvas";

/** What the four projects show between them, each in its project's colour. */
const strip = [...new Map(projects.flatMap((p) => (p.discipline ? [[p.discipline, p.hue] as const] : [])))];

/** The hero, the skyline and the project list. */
export function HomeBoard({ skyline }: { skyline: Skyline | null }) {
  return (
    <>
      <section className="hero">
        <h1 className="shout">
          <span className="line">
            <span>
              I <DesignIt>design</DesignIt> it.
            </span>
          </span>
          <span className="line">
            <span>
              Then I <BuildIt>build it.</BuildIt>
            </span>
          </span>
        </h1>
        {skyline && <SkylineCanvas data={skyline} />}
      </section>

      <ul className="strip" aria-label="What the work covers">
        {strip.map(([item, hue]) => (
          <li key={item} data-hue={hue}>
            {item}
          </li>
        ))}
      </ul>

      <section className="band" id="work" aria-labelledby="work-heading">
        <div className="band-head">
          <h2 id="work-heading">Selected work</h2>
          <p>Four projects</p>
          <span>({String(projects.length).padStart(2, "0")})</span>
        </div>
        <ol className="work">
          {projects.map((project, i) => (
            <li key={project.id} data-hue={project.hue}>
              <span className="num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="what">
                <h3>
                  <Link href={`/work/${project.id}`}>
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
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
