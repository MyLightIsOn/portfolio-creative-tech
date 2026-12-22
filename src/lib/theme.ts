/** Light or dark. Dark unless the reader has picked light. */
export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

/** Sets data-theme on <html>. It is also inlined as a script, so it can only use what is passed in. */
export function applyTheme(key: string) {
  let theme: string | null = null;
  try {
    theme = localStorage.getItem(key);
  } catch {}
  document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
}

/** Runs in <head>, before the first paint, so a light page never flashes dark. */
export const themeScript = `(${applyTheme})("${THEME_KEY}")`;
