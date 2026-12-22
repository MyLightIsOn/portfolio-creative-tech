"use client";

import { useLayoutEffect } from "react";
import { applyTheme, DARK_QUERY, THEME_KEY, type Theme } from "@/lib/theme";

/** "Dark" or "Light" in the header. CSS picks the label, so the server and browser render the same markup. */
export function ThemeToggle() {
  useLayoutEffect(() => {
    // Same rule as the script in <head>. Needed again after React clears <html> in development,
    // and when the system setting changes while the page is open.
    const apply = () => applyTheme(THEME_KEY, DARK_QUERY);
    apply();
    const system = window.matchMedia(DARK_QUERY);
    system.addEventListener("change", apply);
    return () => system.removeEventListener("change", apply);
  }, []);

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

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="to-dark">
        Dark<span className="sr-only"> mode</span>
      </span>
      <span className="to-light">
        Light<span className="sr-only"> mode</span>
      </span>
    </button>
  );
}
