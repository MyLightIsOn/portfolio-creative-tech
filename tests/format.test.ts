import { lastCommitLabel, summaryText } from "@/lib/format";

const now = new Date("2026-12-07T12:00:00Z"), s = now.getTime() / 1000;

it("describes the last commit", () => {
  expect(lastCommitLabel(s - 3 * 3600, now.toISOString(), now)).toBe("last commit 3 hours ago");
  expect(lastCommitLabel(s - 3600, now.toISOString(), now)).toBe("last commit 1 hour ago");
  expect(lastCommitLabel(s - 30, now.toISOString(), now)).toBe("last commit just now");
  expect(lastCommitLabel(s - 5 * 60, now.toISOString(), now)).toBe("last commit 5 minutes ago");
  expect(lastCommitLabel(s - 3 * 86400, now.toISOString(), now)).toBe("last commit 3 days ago");
});

it("hides the label when data is over 24 hours old", () => {
  expect(lastCommitLabel(s, "2026-12-06T11:59:00Z", now)).toBeNull();
});

it("summarizes the count and date range", () => {
  const text = summaryText({ generatedAt: "", repos: [], commits: [[0, 1768478400], [0, 1773576000]] });
  expect(text).toContain("2 commits");
  expect(text).toContain("January 2026");
  expect(text).toContain("March 2026");
});
