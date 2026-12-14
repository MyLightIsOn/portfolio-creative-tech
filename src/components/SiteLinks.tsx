import Link from "next/link";
import { site } from "@/lib/site";

export function SiteLinks() {
  return (
    <ul className="links">
      {site.links.map((link) => (
        <li key={link.label}>
          {link.href.startsWith("/") ? (
            <Link href={link.href} scroll={false}>
              {link.label}
            </Link>
          ) : (
            <a href={link.href}>{link.label}</a>
          )}
        </li>
      ))}
    </ul>
  );
}
