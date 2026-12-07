import "server-only";
import { buildDataset } from "./dataset";
import { createGql, fetchRepos, fetchViewerId, type Gql, type Source } from "./github";
import { projects } from "./projects";
import type { Dataset } from "./types";

/** Public repos outside the owner's accounts that hold their commits. */
const EXTRA: Source[] = [
  { kind: "repo", owner: "tmobile", name: "magentaA11y" },
  { kind: "repo", owner: "lookbooklab", name: "online-store-demo-frontend" },
  { kind: "repo", owner: "KArbeRes", name: "MagentaA11yV2" },
];

/**
 * null means "not configured". Any other problem throws, so Next.js keeps serving
 * the last good page (and a failed build leaves the previous deployment live).
 */
export async function loadDataset(
  env: Record<string, string | undefined> = process.env,
  make: (token: string) => Gql = createGql,
): Promise<Dataset | null> {
  const { GH_TOKEN_PERSONAL: personal, GH_TOKEN_HCI: hci } = env;
  if (!personal && !hci) return null;
  if (!personal || !hci) throw new Error(`Missing ${personal ? "GH_TOKEN_HCI" : "GH_TOKEN_PERSONAL"}`);

  try {
    const mine = make(personal);
    const author = await fetchViewerId(mine);
    const groups = await Promise.all([
      fetchRepos(mine, { kind: "viewer" }, author),
      fetchRepos(make(hci), { kind: "org", login: "HCI-Design-Lab" }, author),
      ...EXTRA.map((source) => fetchRepos(mine, source, author)),
    ]);
    return buildDataset(groups.flat(), projects, new Date());
  } catch (error) {
    console.error("Could not load commit history:", error);
    throw error;
  }
}
