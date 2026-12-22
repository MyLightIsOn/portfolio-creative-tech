import { afterEach, describe, expect, it, vi } from "vitest";
import { darkPalette, palette, themeCss } from "../src/lib/palette";
import { themeScript } from "../src/lib/theme";

/** Runs the script that goes in <head> against a stand-in browser and returns the theme it set. */
function run(stored: string | null | Error, systemDark: boolean) {
  const dataset: { theme?: string } = {};
  vi.stubGlobal("document", { documentElement: { dataset } });
  vi.stubGlobal("matchMedia", () => ({ matches: systemDark }));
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
  it("follows the system until a theme has been picked", () => {
    expect(run(null, true)).toBe("dark");
    expect(run(null, false)).toBe("light");
  });

  it("lets the picked theme win over the system", () => {
    expect(run("light", true)).toBe("light");
    expect(run("dark", false)).toBe("dark");
  });

  it("follows the system when storage is blocked or holds something else", () => {
    expect(run(new Error("blocked"), true)).toBe("dark");
    expect(run("purple", false)).toBe("light");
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
