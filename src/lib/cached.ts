import "server-only";
import { unstable_cache } from "next/cache";
import { loadDataset } from "./load";
import { projects } from "./projects";

/**
 * One fetch an hour, shared by the page and the still image. generatedAt is stored
 * with the data, so a failing refresh shows up as old data rather than fresh.
 */
const cachedDataset = unstable_cache(() => loadDataset(), ["dataset", JSON.stringify(projects)], {
  revalidate: 3600,
});

/** "Not configured" is answered without the cache, so it cannot outlive adding the tokens. */
export function getDataset() {
  const { GH_TOKEN_PERSONAL, GH_TOKEN_HCI } = process.env;
  return GH_TOKEN_PERSONAL || GH_TOKEN_HCI ? cachedDataset() : Promise.resolve(null);
}
