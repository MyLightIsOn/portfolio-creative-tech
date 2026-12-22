import Link from "next/link";
import { site } from "@/lib/site";
import { EmailButton } from "./EmailButton";

export function SiteLinks() {
  return (
    <ul className="links">
      {site.links.map((link) => (
        <li key={link.label}>{link.href.startsWith("/") && !link.href.endsWith(".pdf") ? <Link href={link.href}>{link.label}</Link> : <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>}</li>
      ))}
      <li>
        <EmailButton />
      </li>
    </ul>
  );
}
