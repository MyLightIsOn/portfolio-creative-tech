import { describe, expect, it } from "vitest";
import { darkPalette, HUES, hues, palette, themeCss } from "../src/lib/palette";
import { projects, writing } from "../src/lib/projects";

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a: string, b: string) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};

describe.each(HUES)("%s", (hue) => {
  it.each([
    ["light", palette],
    ["dark", darkPalette],
  ] as const)("is readable in the %s theme", (theme, base) => {
    const tone = hues[hue][theme];
    expect(contrast(tone.onAccent, tone.accent)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(tone.accentText, base.paper)).toBeGreaterThanOrEqual(4.5);
    // Marks on ink blocks are shapes, not text, so 3:1.
    expect(contrast(tone.accentOnInk, base.ink)).toBeGreaterThanOrEqual(3);
  });

  it("has a rule for each theme, and is there for the skyline to read", () => {
    const css = themeCss(palette, darkPalette);
    expect(css).toContain(`}[data-hue="${hue}"]{--accent:${hues[hue].light.accent}`);
    expect(css).toContain(`:root[data-theme="dark"] [data-hue="${hue}"]{--accent:${hues[hue].dark.accent}`);
    expect(css).toContain(`--hue-${hue}:${hues[hue].dark.accent}`);
  });
});

describe("assignment", () => {
  it.each([
    ["projects", projects],
    ["writing", writing],
  ] as const)("gives each of the four %s its own colour", (_, shelf) => {
    expect(shelf.map((p) => p.hue)).toEqual([...HUES]);
  });
});
