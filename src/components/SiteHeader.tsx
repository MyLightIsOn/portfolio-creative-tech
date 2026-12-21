import Link from "next/link";
import { site } from "@/lib/site";

const nav = [{ label: "Work", href: "/#work" }, { label: "Writing", href: "/writing" }, ...site.links];

/** The grid of cells across the top of every page. */
export function SiteHeader({ current }: { current?: "Work" | "Writing" | "Email" }) {
  return (
    <header className="site-top">
      <div className="site-id">
        <Link href="/" className="site-name">
          {site.name}
        </Link>
        <p className="site-role">{site.role}</p>
      </div>
      <nav aria-label="Site">
        <ul>
          {nav.map((item) => {
            const external = item.href.startsWith("http") || item.href.endsWith(".pdf");
            return (
              <li key={item.label}>
                {external ? (
                  <a href={item.href}>
                    {item.label} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <Link href={item.href} aria-current={current === item.label ? "page" : undefined}>
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
