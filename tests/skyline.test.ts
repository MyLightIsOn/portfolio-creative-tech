import { expect, test } from "vitest";
import { buildSkyline } from "../src/lib/skyline";
import type { Dataset } from "../src/lib/types";

const at = (iso: string) => Date.parse(iso) / 1000;

const data: Dataset = {
  generatedAt: "2026-03-29T00:00:00.000Z",
  repos: [
    { name: "a", owner: "me", isPrivate: false, languages: [], total: 4, project: "one" },
    { name: "b", owner: "me", isPrivate: false, languages: [], total: 1, project: null },
  ],
  commits: [
    [0, at("2019-05-01T00:00:00Z")],
    [0, at("2026-03-02T12:00:00Z")],
    [0, at("2026-03-10T00:00:00Z")],
    [1, at("2026-03-28T00:00:00Z")],
    [0, at("2026-03-29T00:00:00Z")],
  ],
};

test("counts the commits inside the window by week, with empty weeks kept", () => {
  const skyline = buildSkyline(data, ["one", "two"], 4)!;
  expect(skyline.start).toBe(at("2026-03-01T00:00:00Z"));
  expect(skyline.weeks).toEqual([1, 1, 0, 2]);
  expect(skyline.total).toBe(4);
});

test("keeps the whole history's totals beside the window", () => {
  const skyline = buildSkyline(data, ["one"], 4)!;
  expect(skyline.allTime).toBe(5);
  expect(skyline.firstYear).toBe(2019);
  expect(skyline.last).toBe(at("2026-03-29T00:00:00Z"));
});

test("counts each project's share separately", () => {
  const skyline = buildSkyline(data, ["one", "two"], 4)!;
  expect(skyline.byProject.one).toEqual([1, 1, 0, 1]);
  expect(skyline.byProject.two).toEqual([0, 0, 0, 0]);
});

test("no commits, no skyline", () => {
  expect(buildSkyline({ ...data, commits: [] }, ["one"])).toBeNull();
});
