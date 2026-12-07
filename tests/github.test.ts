import { createGql, fetchRepos, type Gql } from "@/lib/github";

it("throws on GraphQL errors even when data is present", async () => {
  const gql = createGql("t", async () => new Response(JSON.stringify({ data: {}, errors: [{ message: "nope" }] })));
  await expect(gql("{x}", {})).rejects.toThrow("nope");
});

it("throws on HTTP failure without leaking the token", async () => {
  const gql = createGql("sekret", async () => new Response("bad", { status: 401 }));
  const e = await gql("{x}", {}).catch((e) => e);
  expect(e.message).toContain("401");
  expect(e.message).not.toContain("sekret");
});

it("never lets raw GitHub responses be cached", async () => {
  let init: RequestInit | undefined;
  const gql = createGql("t", async (_url, options) => {
    init = options;
    return new Response(JSON.stringify({ data: {} }));
  });
  await gql("{x}", {});
  expect(init?.cache).toBe("no-store");
});

const commit = (oid: string) => ({ oid, authoredDate: "2026-01-01T00:00:00Z" });
const page = <T>(nodes: T[], endCursor: string | null = null) => ({
  pageInfo: { hasNextPage: endCursor !== null, endCursor },
  nodes,
});
const node = (name: string, branch: unknown) => ({
  name, owner: { login: "o" }, isPrivate: true, isFork: false,
  languages: { nodes: [{ name: "TypeScript" }] }, defaultBranchRef: branch,
});

it("follows repository and history pages and tolerates empty repos", async () => {
  const details: Record<string, unknown> = {
    A: node("a", { target: { id: "head-a", history: page([commit("1")], "h1") } }),
    E: node("empty", null),
  };
  const gql: Gql = async (_query, vars) => {
    if (vars.id === "head-a") return { node: { history: page([commit("2")]) } };
    if (vars.ids) return { nodes: (vars.ids as string[]).map((id) => details[id]) };
    return { viewer: { repositories: vars.cursor ? page([{ id: "E" }]) : page([{ id: "A" }], "r1") } };
  };
  const repos = await fetchRepos(gql, { kind: "viewer" }, "u");
  expect(repos.map((r) => [r.name, r.commits.map((c) => c.oid)])).toEqual([["a", ["1", "2"]], ["empty", []]]);
  expect(repos[0]).toMatchObject({ owner: "o", isPrivate: true, languages: ["TypeScript"] });
});

it("requests repository details in parallel batches", async () => {
  const ids = Array.from({ length: 25 }, (_, i) => ({ id: `r${i}` }));
  let inFlight = 0, most = 0;
  const gql: Gql = async (_query, vars) => {
    if (!vars.ids) return { viewer: { repositories: page(ids) } };
    most = Math.max(most, ++inFlight);
    await new Promise((done) => setTimeout(done, 5));
    inFlight--;
    return { nodes: (vars.ids as string[]).map((id) => node(id, null)) };
  };
  const repos = await fetchRepos(gql, { kind: "viewer" }, "u");
  expect(repos.map((r) => r.name)).toEqual(ids.map((r) => r.id));
  expect(most).toBe(3);
});
