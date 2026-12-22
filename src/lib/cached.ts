import "server-only";
import { unstable_cache } from "next/cache";
import { createGql, fetchContributions } from "./github";

/** One fetch an hour. */
const cachedContributions = unstable_cache(async (token: string) => fetchContributions(createGql(token)), ["contribution-days"], {
  revalidate: 3600,
});

/**
 * null means "not configured", answered without the cache so it cannot outlive adding the token.
 * Any other problem throws, so Next.js keeps serving the last good page.
 */
export function getContributions() {
  const token = process.env.GH_TOKEN_PERSONAL;
  return token ? cachedContributions(token) : Promise.resolve(null);
}
