import { site } from "@/lib/site";
import { SiteLinks } from "./SiteLinks";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="foot-row">
        <p>
          {site.name}. {site.role}.
        </p>
        <SiteLinks />
      </div>
    </footer>
  );
}
