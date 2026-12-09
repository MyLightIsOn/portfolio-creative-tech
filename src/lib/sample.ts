import { galaxyProjects } from "./projects";
import type { Commit, Dataset, Repo } from "./types";

/** Stand-in data for working on the visuals without tokens. Never used in production. */
export function sampleDataset(count = 6000): Dataset {
  const repos: Repo[] = Array.from({ length: 24 }, (_, i) => ({
    name: `sample-repo-${i + 1}`,
    owner: "sample",
    isPrivate: i % 2 === 0,
    languages: ["TypeScript", "CSS"],
    total: 0,
    project: galaxyProjects[i]?.id ?? null,
  }));
  const end = Date.now() / 1000;
  const commits: Commit[] = Array.from({ length: count }, (_, i) => {
    const repo = (i * 7) % repos.length;
    repos[repo].total++;
    return [repo, Math.floor(end - (1 - i / count) * 3 * 365 * 86_400)];
  });
  return { generatedAt: new Date().toISOString(), repos, commits };
}
