"use client";

import { useLayoutEffect } from "react";
import { applyTheme, THEME_KEY, type Theme } from "@/lib/theme";

/**
 * The light switch in the header. Its label names the mode you are in. CSS picks the label and draws
 * the switch from data-theme, so both are right from the first paint.
 */
export function ThemeToggle() {
  // The script in <head> has already done this. React clears <html> in development, so do it again.
  useLayoutEffect(() => applyTheme(THEME_KEY), []);

  const toggle = () => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked: the pick lasts until the page is reloaded.
    }
  };

  // The hidden label is left out of the button's name as well as off the screen.
  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="theme-label">
        <span className="when-dark">
          Dark<span className="sr-only"> mode. Switch to light mode</span>
        </span>
        <span className="when-light">
          Light<span className="sr-only"> mode. Switch to dark mode</span>
        </span>
      </span>
      <span className="switch" aria-hidden="true" />
    </button>
  );
}
