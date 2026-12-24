import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ResumeTimeline } from "../src/components/ResumeTimeline";
import { JOBS } from "../src/lib/resume";

const html = renderToStaticMarkup(createElement(ResumeTimeline));
const text = (s: string) => renderToStaticMarkup(createElement("i", null, s)).slice(3, -4);

describe("ResumeTimeline", () => {
  it("has every job's text in the markup", () => {
    for (const job of JOBS) for (const s of [job.role, ...job.lines]) expect(html).toContain(text(s));
  });

  it("opens on the newest job only", () => {
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toMatch(/aria-pressed="true"[^>]*>Pluralsight</);
  });

  it("can show every panel without JavaScript", () => {
    expect(html).toContain("<noscript>");
  });
});
