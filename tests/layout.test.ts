import { layoutStars, timeAt, type Star } from "@/lib/layout";
import type { Dataset } from "@/lib/types";

const data = (times: number[]): Dataset => ({
  generatedAt: "",
  repos: [{ name: "a", owner: "o", isPrivate: false, languages: [], total: times.length, project: null }],
  commits: times.map((t) => [0, t]),
});
const day = 86400, base = 1767268800; // 2026-01-01T12:00Z

it("handles empty, single and same-day input", () => {
  expect(layoutStars(data([]))).toEqual([]);
  for (const s of [...layoutStars(data([base])), ...layoutStars(data([base, base + 60]))])
    expect([s.x, s.y, s.z, s.t].every(Number.isFinite)).toBe(true);
});

it("lights a whole day at once, oldest first", () => {
  const s = layoutStars(data([base, base + 60, base + 10 * day]));
  expect(s[0].t).toBe(s[1].t);
  expect(s[2].t).toBeGreaterThan(s[1].t);
  expect(s[0].t).toBe(0);
  expect(s[2].t).toBe(1);
});

it("is deterministic and separates same-day stars", () => {
  const d = data([base, base + 60]);
  expect(layoutStars(d)).toEqual(layoutStars(d));
  expect(layoutStars(d)[0].x).not.toBe(layoutStars(d)[1].x);
});

it("puts old stars nearer the center than new ones on average", () => {
  const s = layoutStars(data(Array.from({ length: 1000 }, (_, i) => base + i * day)));
  const r = (a: Star[]) => a.reduce((n, p) => n + Math.hypot(p.x, p.y), 0) / a.length;
  expect(r(s.slice(0, 200))).toBeLessThan(r(s.slice(-200)));
});

it("spaces days by commits made, so a long break takes no room", () => {
  const s = layoutStars(data([base, base + day, base + 1000 * day]));
  expect(s.map((p) => p.t)).toEqual([0, 0.5, 1]);
});

it("reports the date of the newest lit star", () => {
  const s = layoutStars(data([base, base + day, base + 1000 * day]));
  expect(timeAt(s, 0)).toBe(base);
  expect(timeAt(s, 0.75)).toBe(base + day);
  expect(timeAt(s, 1)).toBe(base + 1000 * day);
});

it("keeps commits made in the same second as separate stars", () => {
  const s = layoutStars(data([base, base, base]));
  expect(new Set(s.map((p) => `${p.x},${p.y}`)).size).toBe(3);
});
