export type RawCommit = { oid: string; date: string };

export type RawRepo = {
  name: string;
  owner: string;
  isPrivate: boolean;
  isFork: boolean;
  languages: string[];
  commits: RawCommit[];
};

export type Repo = {
  name: string;
  owner: string;
  isPrivate: boolean;
  languages: string[];
  total: number;
  project: string | null;
};

export type Commit = [repoIndex: number, epochSeconds: number];

/** Everything the browser receives. Commits are oldest first. */
export type Dataset = { generatedAt: string; repos: Repo[]; commits: Commit[] };

export type Project = { id: string; title: string; tint: string; repos: string[] };
