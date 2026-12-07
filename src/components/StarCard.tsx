import { commitCount, formatDay } from "@/lib/format";
import type { Repo } from "@/lib/types";

export type Hover = { index: number; x: number; y: number };

export function StarCard({ repo, time, x, y }: { repo: Repo; time: number; x: number; y: number }) {
  // Open toward the middle of the screen so the card never leaves it.
  const flipX = x > window.innerWidth / 2;
  const flipY = y > window.innerHeight / 2;
  return (
    <div
      className="card"
      style={{
        left: x,
        top: y,
        transform: `translate(${flipX ? "calc(-100% - 14px)" : "14px"}, ${flipY ? "calc(-100% - 10px)" : "10px"})`,
      }}
    >
      <strong>{repo.name}</strong>
      {repo.languages.length > 0 && <span>{repo.languages.join(" · ")}</span>}
      <span>
        {commitCount(repo.total)} · {repo.isPrivate ? "private" : "public"}
      </span>
      <span>{formatDay(time)}</span>
    </div>
  );
}
