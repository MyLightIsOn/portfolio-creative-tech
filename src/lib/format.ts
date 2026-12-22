import type { Dataset } from "./types";

const TIME_ZONE = "America/Los_Angeles";
const DAY = 86_400;

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: TIME_ZONE });
const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: TIME_ZONE });

export const formatDay = (epochSeconds: number) => day.format(epochSeconds * 1000);

export const commitCount = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "commit" : "commits"}`;

export const contributionCount = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "contribution" : "contributions"}`;

export function summaryText({ commits }: Dataset): string {
  if (commits.length === 0) return "No commits to show yet.";
  const first = month.format(commits[0][1] * 1000);
  const last = month.format(commits[commits.length - 1][1] * 1000);
  return `A galaxy of ${commitCount(commits.length)}, one star each, from ${first} to ${last}.`;
}
