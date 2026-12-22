import type { ContributionDay } from "./github";

/** Stand-in data for working on the visuals without a token. Never used in production. */
export function sampleContributions(): { days: ContributionDay[]; generatedAt: string } {
  const now = Date.now();
  const days = Array.from({ length: 365 }, (_, i) => ({
    date: new Date(now - (364 - i) * 86_400_000).toISOString().slice(0, 10),
    count: (i * 37) % 23,
  }));
  return { days, generatedAt: new Date(now).toISOString() };
}
