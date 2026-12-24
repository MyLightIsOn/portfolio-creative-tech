import { describe, expect, it } from "vitest";
import { at, EDUCATION, JOBS, LANES, period, segments } from "../src/lib/resume";

const job = (id: string) => JOBS.find((j) => j.id === id)!;
const lanesOf = (id: string) => Object.keys(job(id).lanes).sort();

describe("the résumé timeline", () => {
  it("places dates along 2009 to 2027", () => {
    expect(at([2009, 1])).toBe(0);
    expect(at([2018, 1])).toBe(50);
    expect(at(null)).toBe(100);
  });

  it("lists jobs oldest first", () => {
    expect(JOBS.map((j) => j.id)).toEqual(["indiana-ag", "galvin", "iupui", "proofpoint", "sparkmeter", "medallia", "seismic", "t-mobile", "pluralsight"]);
  });

  it("gives each job its lanes", () => {
    expect(lanesOf("indiana-ag")).toEqual(["build", "design"]);
    expect(lanesOf("iupui")).toEqual(["teach"]);
    expect(lanesOf("sparkmeter")).toEqual(["build", "design"]);
    expect(lanesOf("t-mobile")).toEqual(["build", "design", "lead", "teach"]);
    expect(lanesOf("pluralsight")).toEqual(["build", "design", "lead"]);
  });

  it("marks the side work and the late start", () => {
    const build = segments("build");
    expect(build.filter((s) => s.side).map((s) => s.job.id)).toEqual(["indiana-ag", "seismic"]);
    expect(build[0].left).toBeCloseTo(at([2010, 5]));
    expect(segments("teach").find((s) => s.job.id === "medallia")!.left).toBeCloseTo(at([2020, 6]));
  });

  it.each(LANES)("never overlaps within the $name lane", ({ id }) => {
    const found = segments(id);
    found.slice(1).forEach((s, i) => expect(s.left).toBeGreaterThanOrEqual(found[i].left + found[i].width - 1e-9));
  });

  it("gives dates to the month, as the bars are drawn", () => {
    expect(period(job("t-mobile"))).toBe("Nov 2024 – Apr 2026");
    expect(period(job("pluralsight"))).toBe("Apr 2026 – now");
  });

  it("gives only years where the months are not known, and draws no gap after them", () => {
    expect(period(job("galvin"))).toBe("2011 – 2014");
    const galvin = segments("design").find((s) => s.job.id === "galvin")!;
    expect(galvin.left + galvin.width).toBeCloseTo(at(job("proofpoint").from));
  });

  it("keeps private details out", () => {
    expect(JSON.stringify([JOBS, EDUCATION])).not.toMatch(/\bArrow\b|translat|@|\d{3}[-. )]\d{3}[-. ]\d{4}/i);
  });
});
