import "server-only";
import { unstable_cache } from "next/cache";
import { loadDataset } from "./load";
import { projects } from "./projects";

/**
 * One fetch an hour, shared by the page and the still image. generatedAt is stored
 * with the data, so a failing refresh shows up as old data rather than fresh.
 */
export const getDataset = unstable_cache(() => loadDataset(), ["dataset", JSON.stringify(projects)], {
  revalidate: 3600,
});
