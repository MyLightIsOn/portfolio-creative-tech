import type { Dataset } from "./types";

const TIME_ZONE = "America/Los_Angeles";
const DAY = 86_400;

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: TIME_ZONE });
const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: TIME_ZONE });

export const formatDay = (epochSeconds: number) => day.format(epochSeconds * 1000);

export const commitCount = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "commit" : "commits"}`;

/** null when the data is too old to say anything about recent work. */
export function lastCommitLabel(lastEpochSeconds: number, generatedAt: string, now: Date): string | null {
  if (now.getTime() - Date.parse(generatedAt) > DAY * 1000) return null;
  const seconds = Math.max(0, now.getTime() / 1000 - lastEpochSeconds);
  const ago = (n: number, unit: string) => `last commit ${n} ${unit}${n === 1 ? "" : "s"} ago`;
  if (seconds < 60) return "last commit just now";
  if (seconds < 3600) return ago(Math.floor(seconds / 60), "minute");
  if (seconds < DAY) return ago(Math.floor(seconds / 3600), "hour");
  return ago(Math.floor(seconds / DAY), "day");
}

export function summaryText({ commits }: Dataset): string {
  if (commits.length === 0) return "No commits to show yet.";
  const first = month.format(commits[0][1] * 1000);
  const last = month.format(commits[commits.length - 1][1] * 1000);
  return `A galaxy of ${commitCount(commits.length)}, one star each, from ${first} to ${last}.`;
}
