import { pickNearest } from "@/lib/pick";

it("picks the closest star within range", () => {
  const p = new Float32Array([0, 0, 8, 0, NaN, NaN]);
  expect(pickNearest(p, 6, 0)).toBe(1);
  expect(pickNearest(p, 100, 100)).toBeNull();
  expect(pickNearest(new Float32Array(), 0, 0)).toBeNull();
});
