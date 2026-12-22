/** Light or dark. The reader's pick is stored; until there is one, the system setting decides. */
export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Sets data-theme on <html>. It is also inlined as a script, so it can only use what is passed in. */
export function applyTheme(key: string, query: string) {
  let theme: string | null = null;
  try {
    theme = localStorage.getItem(key);
  } catch {}
  if (theme !== "light" && theme !== "dark") theme = matchMedia(query).matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
}

/** Runs in <head>, before the first paint, so a dark page never flashes light. */
export const themeScript = `(${applyTheme})("${THEME_KEY}","${DARK_QUERY}")`;
