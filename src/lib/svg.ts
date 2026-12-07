import type { Star } from "./layout";

const SQUASH = Math.cos((35 * Math.PI) / 180);

/** A still picture of the galaxy, seen at the same tilt as the live one. */
export function galaxySvg(stars: Star[]): string {
  const circles = stars
    .map((s) => `<circle cx="${s.x.toFixed(1)}" cy="${(-s.y * SQUASH).toFixed(1)}" r="0.55"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-140 -105 280 210" fill="#dbe6ff" fill-opacity="0.8">${circles}</svg>`;
}
