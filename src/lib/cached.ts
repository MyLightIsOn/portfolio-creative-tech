import "server-only";
import { unstable_cache } from "next/cache";
import { createGql, fetchContributions } from "./github";

/**
 * One fetch an hour. generatedAt is stored with the data, so a failing refresh
 * shows up as old data rather than fresh.
 */
const cachedContributions = unstable_cache(
  async (token: string) => ({ days: await fetchContributions(createGql(token)), generatedAt: new Date().toISOString() }),
  ["contributions"],
  { revalidate: 3600 },
);

/**
 * null means "not configured", answered without the cache so it cannot outlive adding the token.
 * Any other problem throws, so Next.js keeps serving the last good page.
 */
export function getContributions() {
  const token = process.env.GH_TOKEN_PERSONAL;
  return token ? cachedContributions(token) : Promise.resolve(null);
}
