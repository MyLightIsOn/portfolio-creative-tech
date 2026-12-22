import type { ContributionDay } from "./github";

const DAY = 86_400;

/** A year of contributions counted by week, oldest first. Weeks start on Sunday, as on GitHub. */
export type Skyline = {
  /** Epoch seconds at noon UTC on the first Sunday, so it formats as that date in US time zones. */
  start: number;
  weeks: number[];
  total: number;
  /** The newest day with a contribution, and when the data was read. */
  last: string;
  generatedAt: string;
};

export function buildSkyline(days: ContributionDay[], generatedAt: string): Skyline | null {
  const noon = (date: string) => Date.parse(`${date}T12:00:00Z`) / 1000;
  const active = days.filter((day) => day.count > 0);
  if (active.length === 0) return null;
  const first = noon(days[0].date);
  const start = first - new Date(first * 1000).getUTCDay() * DAY;
  const at = (date: string) => Math.floor((noon(date) - start) / (7 * DAY));
  const weeks = new Array<number>(at(days[days.length - 1].date) + 1).fill(0);
  for (const day of active) weeks[at(day.date)] += day.count;
  return { start, weeks, total: weeks.reduce((sum, n) => sum + n, 0), last: active[active.length - 1].date, generatedAt };
}
