import "server-only";
import type { RawCommit, RawRepo } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Gql = (query: string, variables: Record<string, unknown>) => Promise<any>;

export type Source =
  | { kind: "viewer" }
  | { kind: "org"; login: string }
  | { kind: "repo"; owner: string; name: string };

export function createGql(token: string, fetchImpl: typeof fetch = fetch): Gql {
  return async (query, variables) => {
    const response = await fetchImpl("https://api.github.com/graphql", {
      method: "POST",
      // The whole dataset is cached instead (cached.ts), so its timestamp stays true.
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

export async function fetchViewerId(gql: Gql): Promise<string> {
  return (await gql("query { viewer { id } }", {})).viewer.id;
}

const HISTORY = "pageInfo { hasNextPage endCursor } nodes { oid authoredDate }";
const REPO = `
  name owner { login } isPrivate isFork
  languages(first: 4, orderBy: { field: SIZE, direction: DESC }) { nodes { name } }
  defaultBranchRef { target { ... on Commit { id history(first: 100, author: { id: $author }) { ${HISTORY} } } } }
`;
const LIST = "pageInfo { hasNextPage endCursor } nodes { id }";
// Small enough that GitHub does not time out on the commit histories.
const BATCH = 10;

const QUERIES = {
  viewer: `query($cursor: String) {
    viewer { repositories(first: 100, after: $cursor, affiliations: [OWNER], ownerAffiliations: [OWNER]) { ${LIST} } }
  }`,
  org: `query($cursor: String, $login: String!) {
    organization(login: $login) { repositories(first: 100, after: $cursor) { ${LIST} } }
  }`,
  details: `query($author: ID!, $ids: [ID!]!) {
    nodes(ids: $ids) { ... on Repository { ${REPO} } }
  }`,
  repo: `query($author: ID!, $owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) { ${REPO} }
  }`,
  history: `query($author: ID!, $id: ID!, $cursor: String) {
    node(id: $id) { ... on Commit { history(first: 100, after: $cursor, author: { id: $author }) { ${HISTORY} } } }
  }`,
};

/* eslint-disable @typescript-eslint/no-explicit-any */
async function toRawRepo(gql: Gql, node: any, author: string): Promise<RawRepo> {
  const head = node.defaultBranchRef?.target;
  const commits: RawCommit[] = [];
  let history = head?.history;
  while (history) {
    for (const c of history.nodes) commits.push({ oid: c.oid, date: c.authoredDate });
    if (!history.pageInfo.hasNextPage) break;
    const next = await gql(QUERIES.history, { author, id: head.id, cursor: history.pageInfo.endCursor });
    history = next.node.history;
  }
  return {
    name: node.name,
    owner: node.owner.login,
    isPrivate: node.isPrivate,
    isFork: node.isFork,
    languages: node.languages.nodes.map((l: { name: string }) => l.name),
    commits,
  };
}

export async function fetchRepos(gql: Gql, source: Source, authorId: string): Promise<RawRepo[]> {
  if (source.kind === "repo") {
    const data = await gql(QUERIES.repo, { author: authorId, owner: source.owner, name: source.name });
    return [await toRawRepo(gql, data.repository, authorId)];
  }

  const ids: string[] = [];
  let cursor: string | null = null;
  do {
    const data: any =
      source.kind === "viewer"
        ? await gql(QUERIES.viewer, { cursor })
        : await gql(QUERIES.org, { cursor, login: source.login });
    const page: any = (source.kind === "viewer" ? data.viewer : data.organization).repositories;
    ids.push(...page.nodes.map((n: { id: string }) => n.id));
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);

  const batches = Array.from({ length: Math.ceil(ids.length / BATCH) }, (_, i) => ids.slice(i * BATCH, (i + 1) * BATCH));
  const repos = await Promise.all(
    batches.map(async (batch) => {
      const data = await gql(QUERIES.details, { author: authorId, ids: batch });
      return Promise.all(data.nodes.map((node: any) => toRawRepo(gql, node, authorId)));
    }),
  );
  return repos.flat();
}
