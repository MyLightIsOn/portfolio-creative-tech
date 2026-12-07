import type { Gql } from "@/lib/github";
import { loadDataset } from "@/lib/load";

const none = { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [] };
const bare = {
  name: "x", owner: { login: "o" }, isPrivate: false, isFork: false,
  languages: { nodes: [] }, defaultBranchRef: null,
};
const one = { pageInfo: none.pageInfo, nodes: [{ id: "r" }] };
const empty = {
  viewer: { id: "u", repositories: one },
  organization: { repositories: one },
  nodes: [bare],
  repository: bare,
};
const both = { GH_TOKEN_PERSONAL: "p", GH_TOKEN_HCI: "h" };

it("returns null with no tokens", async () => {
  expect(await loadDataset({})).toBeNull();
});

it("ignores GITHUB_TOKEN", async () => {
  expect(await loadDataset({ GITHUB_TOKEN: "x" })).toBeNull();
});

it("throws when one token is missing", async () => {
  await expect(loadDataset({ GH_TOKEN_PERSONAL: "x" })).rejects.toThrow("GH_TOKEN_HCI");
});

it("throws when any source fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const make = (token: string): Gql => async () => {
    if (token === "h") throw new Error("expired");
    return empty;
  };
  await expect(loadDataset(both, make)).rejects.toThrow("expired");
});

it("returns a dataset when every source answers", async () => {
  const data = await loadDataset(both, () => async () => empty);
  expect(data?.commits).toEqual([]);
});

it("throws when a token can no longer see any repositories", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const make = (token: string): Gql => async () =>
    token === "h" ? { ...empty, organization: { repositories: none } } : empty;
  await expect(loadDataset(both, make)).rejects.toThrow("HCI-Design-Lab");
});
