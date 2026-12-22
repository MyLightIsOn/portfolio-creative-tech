"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, DARK_QUERY, THEME_KEY, type Theme } from "@/lib/theme";

function watchTheme(changed: () => void) {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/**
 * The dark mode switch in the header. CSS draws its position from data-theme, so it is right from the
 * first paint; the state here is what screen readers are told.
 */
export function ThemeToggle() {
  const dark = useSyncExternalStore(
    watchTheme,
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );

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
    <button type="button" role="switch" aria-checked={dark} className="theme-toggle" onClick={toggle}>
      <span>
        Dark<span className="sr-only"> mode</span>
      </span>
      <span className="switch" aria-hidden="true" />
    </button>
  );
}
