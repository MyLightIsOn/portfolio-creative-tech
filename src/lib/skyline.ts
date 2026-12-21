import type { Dataset } from "./types";

const WEEK = 7 * 86_400;

/** Recent commits counted by week, oldest first, with a separate count for each project. */
export type Skyline = {
  /** Epoch seconds at which the first week begins. Each week after it is seven days on. */
  start: number;
  weeks: number[];
  byProject: Record<string, number[]>;
  /** Commits inside the window, and in the whole history. */
  total: number;
  allTime: number;
  firstYear: number;
  /** Epoch seconds of the newest commit, and when the data was read. */
  last: number;
  generatedAt: string;
};

/** The last `span` weeks up to when the data was read. The final week ends at that moment. */
export function buildSkyline({ repos, commits, generatedAt }: Dataset, projectIds: string[], span = 104): Skyline | null {
  if (commits.length === 0) return null;
  const end = Math.floor(Date.parse(generatedAt) / 1000);
  const start = end - span * WEEK;
  const weeks = new Array<number>(span).fill(0);
  const byProject = Object.fromEntries(projectIds.map((id) => [id, new Array<number>(span).fill(0)]));
  let total = 0;
  for (const [repo, time] of commits) {
    if (time <= start) continue;
    const i = Math.min(span - 1, Math.floor((time - start - 1) / WEEK));
    weeks[i]++;
    total++;
    const project = repos[repo].project;
    if (project && byProject[project]) byProject[project][i]++;
  }
  return { start, weeks, byProject, total, allTime: commits.length, firstYear: new Date(commits[0][1] * 1000).getUTCFullYear(), last: commits[commits.length - 1][1], generatedAt };
}
