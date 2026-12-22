import type { Dataset } from "./types";

const TIME_ZONE = "America/Los_Angeles";
const DAY = 86_400;

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: TIME_ZONE });
const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: TIME_ZONE });

export const formatDay = (epochSeconds: number) => day.format(epochSeconds * 1000);

export const commitCount = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "commit" : "commits"}`;

export const contributionCount = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "contribution" : "contributions"}`;

const isoDay = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: TIME_ZONE });

/** `last` is YYYY-MM-DD. null when the data is too old to say anything about recent work. */
export function lastContributionLabel(last: string, generatedAt: string, now: Date): string | null {
  if (now.getTime() - Date.parse(generatedAt) > DAY * 1000) return null;
  const days = Math.max(0, Math.round((Date.parse(isoDay.format(now)) - Date.parse(last)) / (DAY * 1000)));
  if (days === 0) return "last contribution today";
  if (days === 1) return "last contribution yesterday";
  return `last contribution ${days} days ago`;
}

export function summaryText({ commits }: Dataset): string {
  if (commits.length === 0) return "No commits to show yet.";
  const first = month.format(commits[0][1] * 1000);
  const last = month.format(commits[commits.length - 1][1] * 1000);
  return `A galaxy of ${commitCount(commits.length)}, one star each, from ${first} to ${last}.`;
}
