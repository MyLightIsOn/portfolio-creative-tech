import type { ContributionDay } from "./github";

/** Stand-in data for working on the visuals without a token. Never used in production. */
export function sampleContributions(): ContributionDay[] {
  const now = Date.now();
  return Array.from({ length: 365 }, (_, i) => ({
    date: new Date(now - (364 - i) * 86_400_000).toISOString().slice(0, 10),
    count: (i * 37) % 23,
  }));
}
