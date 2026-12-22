import Link from "next/link";
import { bodies, minutesToRead } from "@/content";
import { writing } from "@/lib/projects";

/** The four papers as a grid of cells. `level` is the heading level of each title. */
export function WritingList({ level: Title = "h3" }: { level?: "h2" | "h3" }) {
  return (
    <ol className="papers">
      {writing.map((paper, i) => (
        <li key={paper.id} data-hue={paper.hue}>
          <p className="meta">
            <span>P.{String(i + 1).padStart(2, "0")}</span>
            <span>{minutesToRead(bodies[paper.id])} min read</span>
          </p>
          <Title>
            <Link href={`/work/${paper.id}`}>{paper.title}</Link>
          </Title>
          <p className="sum">{paper.summary}</p>
          <span className="go" aria-hidden="true">
            Read →
          </span>
        </li>
      ))}
    </ol>
  );
}
