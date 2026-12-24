import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { revealJob } from "../src/components/ResumeTimeline";

const css = readFileSync(new URL("../src/app/resume/resume.css", import.meta.url), "utf8");
const print = css.split("@media print")[1] ?? "";

describe("picking a job", () => {
  it("brings its details into view, which on a phone are below the chart", () => {
    const scrollIntoView = vi.fn();
    const getElementById = vi.fn(() => ({ scrollIntoView }));
    revealJob("seismic", { getElementById } as unknown as Document);
    expect(getElementById).toHaveBeenCalledWith("job-seismic");
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
  });
});

describe("printing the résumé", () => {
  it("prints every job, not only the picked one", () => {
    expect(print).toMatch(/\.r-job\[hidden\][^{}]*\{[^}]*display:\s*grid/);
  });

  it("prints dark text on white whatever the theme", () => {
    expect(print).toMatch(/--paper:\s*#fff/);
    expect(print).toMatch(/--ink:\s*#000/);
  });
});
