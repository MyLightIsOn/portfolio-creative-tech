import type { Commit, Dataset, Project, RawRepo, Repo } from "./types";

const EARLIEST = Date.UTC(2008, 0, 1);
const DAY_MS = 86_400_000;

export function buildDataset(raw: RawRepo[], projects: Project[], now: Date): Dataset {
  const seen = new Set<string>();
  const repos: Repo[] = [];
  const commits: Commit[] = [];

  // Originals first, so a commit shared with a fork is credited to the original.
  for (const source of [...raw].sort((a, b) => Number(a.isFork) - Number(b.isFork))) {
    const times: number[] = [];
    for (const { oid, date } of source.commits) {
      const ms = Date.parse(date);
      if (seen.has(oid) || !(ms >= EARLIEST && ms <= now.getTime() + DAY_MS)) continue;
      seen.add(oid);
      times.push(Math.floor(ms / 1000));
    }
    if (times.length === 0) continue;

    const full = `${source.owner}/${source.name}`;
    const index = repos.length;
    repos.push({
      name: source.name,
      owner: source.owner,
      isPrivate: source.isPrivate,
      languages: source.languages,
      total: times.length,
      project: projects.find((p) => p.repos.includes(full))?.id ?? null,
    });
    for (const time of times) commits.push([index, time]);
  }

  commits.sort((a, b) => a[1] - b[1]);
  return { generatedAt: now.toISOString(), repos, commits };
}
