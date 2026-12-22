import { lastContributionLabel, summaryText } from "@/lib/format";

const now = new Date("2026-12-07T12:00:00Z");

it("describes the last contribution by day", () => {
  expect(lastContributionLabel("2026-12-07", now.toISOString(), now)).toBe("last contribution today");
  expect(lastContributionLabel("2026-12-06", now.toISOString(), now)).toBe("last contribution yesterday");
  expect(lastContributionLabel("2026-12-04", now.toISOString(), now)).toBe("last contribution 3 days ago");
});

it("hides the label when data is over 24 hours old", () => {
  expect(lastContributionLabel("2026-12-07", "2026-12-06T11:59:00Z", now)).toBeNull();
});

it("summarizes the count and date range", () => {
  const text = summaryText({ generatedAt: "", repos: [], commits: [[0, 1768478400], [0, 1773576000]] });
  expect(text).toContain("2 commits");
  expect(text).toContain("January 2026");
  expect(text).toContain("March 2026");
});
