import { createGql, fetchContributions, type Gql } from "@/lib/github";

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

it("flattens the calendar into days, oldest first", async () => {
  const weeks = [{ contributionDays: [{ date: "2026-01-03", contributionCount: 2 }] }, { contributionDays: [{ date: "2026-01-04", contributionCount: 0 }] }];
  const gql: Gql = async () => ({ viewer: { contributionsCollection: { contributionCalendar: { weeks } } } });
  expect(await fetchContributions(gql)).toEqual([
    { date: "2026-01-03", count: 2 },
    { date: "2026-01-04", count: 0 },
  ]);
});
