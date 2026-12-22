import { summaryText } from "@/lib/format";

it("summarizes the count and date range", () => {
  const text = summaryText({ generatedAt: "", repos: [], commits: [[0, 1768478400], [0, 1773576000]] });
  expect(text).toContain("2 commits");
  expect(text).toContain("January 2026");
  expect(text).toContain("March 2026");
});
