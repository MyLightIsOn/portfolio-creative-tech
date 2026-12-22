import { expect, test } from "vitest";
import { buildSkyline } from "../src/lib/skyline";

const day = (date: string, count: number) => ({ date, count });
// 2026-03-01 is a Sunday.
const days = [day("2026-03-01", 1), day("2026-03-07", 2), day("2026-03-08", 0), day("2026-03-15", 4), day("2026-03-16", 0)];

test("counts contributions by week from Sunday, with empty weeks kept", () => {
  const skyline = buildSkyline(days, "2026-03-16T00:00:00.000Z")!;
  expect(skyline.weeks).toEqual([3, 0, 4]);
  expect(skyline.total).toBe(7);
  expect(skyline.last).toBe("2026-03-15");
});

test("starts on the Sunday of the first week", () => {
  const skyline = buildSkyline([day("2026-03-04", 1)], "")!;
  expect(skyline.start).toBe(Date.parse("2026-03-01T12:00:00Z") / 1000);
});

test("no contributions, no skyline", () => {
  expect(buildSkyline([day("2026-03-01", 0)], "")).toBeNull();
});
