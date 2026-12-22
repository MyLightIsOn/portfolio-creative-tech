/**
 * Every colour on the site comes from here: the pages, the diagrams, the commit skyline and
 * the share images. To try a palette, edit one below or add your own, then set ACTIVE.
 */
export type Palette = {
  /** The page background. */
  paper: string;
  /** Text, rules and solid blocks. */
  ink: string;
  /** The one loud colour: fills and marks. */
  accent: string;
  /** Text that sits on top of the accent. */
  onAccent: string;
  /** The accent for small text on paper. Darken it until it passes 4.5:1 against paper. */
  accentText: string;
  /** Secondary text and quiet marks. Also needs 4.5:1 against paper. */
  muted: string;
};

export const palettes = {
  concrete: { paper: "#efede6", ink: "#0b0b0b", accent: "#ff3d00", onAccent: "#0b0b0b", accentText: "#c22e00", muted: "#5d5b55" },
  blueprint: { paper: "#f4f4f1", ink: "#0a0a0a", accent: "#1f3bff", onAccent: "#ffffff", accentText: "#1f3bff", muted: "#5b5d66" },
  signal: { paper: "#f3f1ea", ink: "#0b0b0b", accent: "#ffd400", onAccent: "#0b0b0b", accentText: "#7a6200", muted: "#5d5b55" },
  asphalt: { paper: "#0c0c0c", ink: "#f1efe8", accent: "#d7ff1f", onAccent: "#0c0c0c", accentText: "#d7ff1f", muted: "#a3a199" },
  mono: { paper: "#ffffff", ink: "#000000", accent: "#000000", onAccent: "#ffffff", accentText: "#000000", muted: "#595959" },
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof palettes;

export const ACTIVE: PaletteName = "signal";

export const palette: Palette = palettes[ACTIVE];

/** Dark mode: purple on a near-black page. accentOnInk is the deeper purple for marks on pale ink blocks. */
export const darkPalette: Palette & { accentOnInk: string } = { paper: "#0c0c0c", ink: "#f1efe8", accent: "#bf80ff", onAccent: "#0b0b0b", accentText: "#bf80ff", muted: "#a3a199", accentOnInk: "#7b2fd0" };

/** The four theme colours. Each case study and paper takes one, and the skyline falls in all four. */
export const HUES = ["red", "blue", "yellow", "green"] as const;
export type Hue = (typeof HUES)[number];

/** What a theme colour replaces. accentOnInk is for marks on ink blocks. */
type Tone = { accent: string; onAccent: string; accentText: string; accentOnInk: string };

export const hues: Record<Hue, { light: Tone; dark: Tone }> = {
  red: {
    light: { accent: "#ff3b30", onAccent: "#0b0b0b", accentText: "#c4170c", accentOnInk: "#ff3b30" },
    dark: { accent: "#ff6258", onAccent: "#0b0b0b", accentText: "#ff6258", accentOnInk: "#c4170c" },
  },
  blue: {
    light: { accent: "#2f5bff", onAccent: "#ffffff", accentText: "#1f45d6", accentOnInk: "#5c7fff" },
    dark: { accent: "#6c8cff", onAccent: "#0b0b0b", accentText: "#6c8cff", accentOnInk: "#1f45d6" },
  },
  yellow: {
    light: { accent: "#ffd400", onAccent: "#0b0b0b", accentText: "#7a6200", accentOnInk: "#ffd400" },
    dark: { accent: "#ffd400", onAccent: "#0b0b0b", accentText: "#ffd400", accentOnInk: "#7a6200" },
  },
  green: {
    light: { accent: "#12b76a", onAccent: "#0b0b0b", accentText: "#08703f", accentOnInk: "#12b76a" },
    dark: { accent: "#2fd180", onAccent: "#0b0b0b", accentText: "#2fd180", accentOnInk: "#08703f" },
  },
};

/** A palette as CSS declarations. */
function declarations(p: Palette, accentOnInk: string): string {
  return `--paper:${p.paper};--ink:${p.ink};--accent:${p.accent};--on-accent:${p.onAccent};--accent-text:${p.accentText};--muted:${p.muted};--accent-on-ink:${accentOnInk}`;
}

/** All four theme colours by name, for whatever needs them side by side. */
const swatches = (theme: "light" | "dark") => HUES.map((hue) => `--hue-${hue}:${hues[hue][theme].accent}`).join(";");

/** The rules that recolour anything marked data-hue, and everything inside it. */
const hueRules = (theme: "light" | "dark", scope: string) =>
  HUES.map((hue) => {
    const t = hues[hue][theme];
    return `${scope}[data-hue="${hue}"]{--accent:${t.accent};--on-accent:${t.onAccent};--accent-text:${t.accentText};--accent-on-ink:${t.accentOnInk}}`;
  }).join("");

/**
 * Both themes as CSS custom properties on <html>. --accent-on-ink is for accent marks on ink blocks,
 * which turn pale in the dark theme and so need a darkened accent there.
 */
export function themeCss(light: Palette, dark: Palette & { accentOnInk: string }): string {
  const dim = ':root[data-theme="dark"]';
  return `:root{color-scheme:light;${declarations(light, light.accent)};${swatches("light")}}${dim}{color-scheme:dark;${declarations(dark, dark.accentOnInk)};${swatches("dark")}}${hueRules("light", "")}${hueRules("dark", `${dim} `)}`;
}
