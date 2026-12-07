import { galaxySvg } from "@/lib/svg";

it("draws one circle per star and nothing when empty", () => {
  const star = { x: 1, y: 2, z: 0, t: 0, repo: 0, time: 0 };
  expect(galaxySvg([star, star]).match(/<circle/g)).toHaveLength(2);
  expect(galaxySvg([])).toContain("<svg");
  expect(galaxySvg([])).not.toContain("<circle");
});
