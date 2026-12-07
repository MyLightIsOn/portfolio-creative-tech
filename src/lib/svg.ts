import type { Star } from "./layout";
import { starColor } from "./starColor";

const SQUASH = Math.cos((35 * Math.PI) / 180);

// A gradient, not a blur filter: blurring thousands of stars stalls the browser.
const GLOW = `<radialGradient id="glow"><stop offset="0" stop-color="#ffdca8" stop-opacity="0.28"/><stop offset="0.45" stop-color="#b9c6ff" stop-opacity="0.1"/><stop offset="1" stop-color="#8cb2ff" stop-opacity="0"/></radialGradient>`;

/** A still picture of the galaxy, seen at the same tilt as the live one. */
export function galaxySvg(stars: Star[]): string {
  const circles = stars
    .map((s, i) => {
      // Mostly small stars with a few large ones, like the live galaxy.
      const r = 0.4 + 1.1 * Math.pow((i * 0.5698402911) % 1, 7);
      return `<circle cx="${s.x.toFixed(1)}" cy="${(-s.y * SQUASH).toFixed(1)}" r="${r.toFixed(2)}" fill="${starColor(s.x, s.y, i)}"/>`;
    })
    .join("");
  const glow = stars.length ? `<defs>${GLOW}</defs><ellipse rx="115" ry="${(115 * SQUASH).toFixed(1)}" fill="url(#glow)"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-140 -105 280 210">${glow}${circles}</svg>`;
}
