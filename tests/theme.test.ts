import { afterEach, describe, expect, it, vi } from "vitest";
import { darkPalette, palette, themeCss } from "../src/lib/palette";
import { themeScript } from "../src/lib/theme";

/** Runs the script that goes in <head> against a stand-in browser and returns the theme it set. */
function run(stored: string | null | Error) {
  const dataset: { theme?: string } = {};
  vi.stubGlobal("document", { documentElement: { dataset } });
  vi.stubGlobal("localStorage", {
    getItem: () => {
      if (stored instanceof Error) throw stored;
      return stored;
    },
  });
  new Function(themeScript)();
  return dataset.theme;
}

afterEach(() => vi.unstubAllGlobals());

describe("themeScript", () => {
  it("is dark until a theme has been picked", () => {
    expect(run(null)).toBe("dark");
  });

  it("keeps the picked theme", () => {
    expect(run("light")).toBe("light");
    expect(run("dark")).toBe("dark");
  });

  it("is dark when storage is blocked or holds something else", () => {
    expect(run(new Error("blocked"))).toBe("dark");
    expect(run("purple")).toBe("dark");
  });
});

describe("themeCss", () => {
  it("sets the light colours by default and the dark ones under data-theme", () => {
    const [light, dark] = themeCss(palette, darkPalette).split(':root[data-theme="dark"]');
    expect(light).toContain(`--paper:${palette.paper}`);
    expect(dark).toContain(`--paper:${darkPalette.paper}`);
    // On ink, which is pale in the dark theme, the accent has to be a darkened one.
    expect(light).toContain(`--accent-on-ink:${palette.accent}`);
    expect(dark).toContain(`--accent-on-ink:${darkPalette.accentOnInk}`);
  });
});
