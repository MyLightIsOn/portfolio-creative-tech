import { describe, expect, it } from "vitest";
import config from "../next.config";
import { site } from "../src/lib/site";

describe("the résumé link", () => {
  it("goes to the page, not the PDF", () => {
    expect(site.links.find((l) => l.label === "Résumé")!.href).toBe("/resume");
  });

  it("sends the old PDF address to the page", async () => {
    expect(await config.redirects!()).toContainEqual({ source: "/lawrence-moore-resume.pdf", destination: "/resume", permanent: true });
  });
});
