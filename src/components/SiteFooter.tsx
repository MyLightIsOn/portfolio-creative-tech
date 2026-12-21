import Link from "next/link";
import { site } from "@/lib/site";
import { SiteLinks } from "./SiteLinks";

/** `shout` is the big "Say hello" link, left off the page it leads to. */
export function SiteFooter({ shout = true }: { shout?: boolean }) {
  return (
    <footer className="foot">
      {shout && (
        <Link href="/email" className="foot-shout">
        <span>Say hello</span>
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </Link>
      )}
      <div className="foot-row">
        <p>
          {site.name}. {site.role}.
        </p>
        <SiteLinks />
      </div>
    </footer>
  );
}
