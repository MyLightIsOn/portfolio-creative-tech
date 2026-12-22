import "server-only";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Gql = (query: string, variables: Record<string, unknown>) => Promise<any>;

/** One square of the profile graph. `date` is YYYY-MM-DD. */
export type ContributionDay = { date: string; count: number };

export function createGql(token: string, fetchImpl: typeof fetch = fetch): Gql {
  return async (query, variables) => {
    const response = await fetchImpl("https://api.github.com/graphql", {
      method: "POST",
      // The result is cached instead (cached.ts), so its timestamp stays true.
      cache: "no-store",
      headers: { Authorization: `bearer ${token}`, "User-Agent": "portfolio" },
      body: JSON.stringify({ query, variables }),
    });
    if (!response.ok) throw new Error(`GitHub request failed with ${response.status}`);
    const body = await response.json();
    if (body.errors?.length)
      throw new Error(`GitHub: ${body.errors.map((e: { message: string }) => e.message).join("; ")}`);
    return body.data;
  };
}

// With no dates given, GitHub answers for the last year, as the profile page does.
const CALENDAR = `query {
  viewer { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } }
}`;

/** The token owner's contribution graph for the last year, oldest day first. */
export async function fetchContributions(gql: Gql): Promise<ContributionDay[]> {
  const data = await gql(CALENDAR, {});
  const weeks: { contributionDays: { date: string; contributionCount: number }[] }[] = data.viewer.contributionsCollection.contributionCalendar.weeks;
  return weeks.flatMap((week) => week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount })));
}
