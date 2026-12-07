/** Gold core fading to blue-white arms, like a real spiral galaxy. */
const STOPS: [radius: number, rgb: [number, number, number]][] = [
  [0, [255, 214, 150]],
  [0.28, [255, 232, 196]],
  [0.55, [226, 234, 255]],
  [1, [140, 178, 255]],
];
const PINK: [number, number, number] = [255, 138, 186];
const ORANGE: [number, number, number] = [255, 164, 102];

const hex = (rgb: number[]) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** The resting color of a star. Stable for a given position in the history. */
export function starColor(x: number, y: number, index: number): string {
  const pick = (index * 0.7548776662) % 1;
  const radius = Math.min(1, Math.hypot(x, y) / 100);
  if (pick > 0.955 && radius > 0.2) return hex(PINK);
  if (pick < 0.05) return hex(ORANGE);

  const next = Math.max(1, STOPS.findIndex(([r]) => r >= radius));
  const [fromRadius, from] = STOPS[next - 1];
  const [toRadius, to] = STOPS[next];
  const k = (radius - fromRadius) / (toRadius - fromRadius);
  return hex(from.map((v, i) => v + (to[i] - v) * k));
}
