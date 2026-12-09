import { buildDataset } from "@/lib/dataset";
import type { RawRepo } from "@/lib/types";

const now = new Date("2026-12-07T12:00:00Z");
const repo = (name: string, dates: [string, string][], extra: Partial<RawRepo> = {}): RawRepo => ({
  name, owner: "o", isPrivate: false, isFork: false, languages: ["TypeScript"],
  commits: dates.map(([oid, date]) => ({ oid, date })), ...extra,
});
const proj = [{ id: "p", title: "P", tint: "#fff", kind: "github" as const, repos: ["o/a"] }];

it("sorts oldest first and totals per repo", () => {
  const d = buildDataset([repo("a", [["2", "2026-01-02T00:00:00Z"], ["1", "2026-01-01T00:00:00Z"]])], proj, now);
  expect(d.commits.map((c) => c[1])).toEqual([1767225600, 1767312000]);
  expect(d.repos[0]).toMatchObject({ total: 2, project: "p" });
  expect(d.generatedAt).toBe(now.toISOString());
});

it("counts a shared commit once, for the non-fork", () => {
  const c: [string, string][] = [["x", "2026-01-01T00:00:00Z"]];
  const d = buildDataset([repo("copy", c, { isFork: true }), repo("a", c)], proj, now);
  expect(d.commits).toHaveLength(1);
  expect(d.repos.map((r) => r.name)).toEqual(["a"]);
});

it("drops commits before 2008 or more than a day ahead", () => {
  const d = buildDataset([repo("a", [["1", "1970-01-01T00:00:00Z"], ["2", "2030-01-01T00:00:00Z"], ["3", "2026-01-01T00:00:00Z"]])], proj, now);
  expect(d.commits).toHaveLength(1);
});

it("ships no hashes", () => {
  const d = buildDataset([repo("a", [["secretoid", "2026-01-01T00:00:00Z"]])], proj, now);
  expect(JSON.stringify(d)).not.toContain("secretoid");
});
