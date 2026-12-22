"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { HUES } from "@/lib/palette";
import { site } from "@/lib/site";
import { EmailButton } from "./EmailButton";
import { ThemeToggle } from "./ThemeToggle";

const nav = [{ label: "Home", href: "/" }, ...site.links];

/** Each menu item takes the next theme colour on hover. */
const hue = (i: number) => HUES[i % HUES.length];

/** The grid of cells across the top of every page. On a phone the nav folds away behind a menu button. */
/** `home` marks the Home link, on the home page only. */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  return (
    <header
      className={open ? "site-top open" : "site-top"}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        close();
        button.current?.focus();
      }}
    >
      <div className="site-id">
        <Link href="/" className="site-name">
          {site.name}
        </Link>
        <p className="site-role">{site.role}</p>
      </div>
      <button ref={button} type="button" className="menu-button" aria-label="Menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d={open ? "M4 4 20 20M20 4 4 20" : "M2 5H22M2 12H22M2 19H22"} />
        </svg>
      </button>
      <nav id="site-nav" aria-label="Site">
        <ul>
          {nav.map((item, i) => {
            const external = item.href.startsWith("http") || item.href.endsWith(".pdf");
            return (
              <li key={item.label} data-hue={hue(i)}>
                {external ? (
                  <a href={item.href} target="_blank" rel="noreferrer" onClick={close}>
                    {item.label} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  // Home points at this page on the home page, so the menu has to close itself.
                  <Link href={item.href} aria-current={home && item.href === "/" ? "page" : undefined} onClick={close}>
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
          <li data-hue={hue(nav.length)}>
            <EmailButton />
          </li>
          <li data-hue={hue(nav.length + 1)}>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
