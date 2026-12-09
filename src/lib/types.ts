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

/** Long-form content for a project page, set in `src/content`. Text takes *italic* and [text](url) markup. */
export type Block =
  | { type: "h2" | "p" | "ref" | "quote"; text: string }
  | { type: "ol"; items: string[] }
  | { type: "figure"; src: string; alt: string; width: number; height: number; caption: string }
  /** A diagram drawn in code, by its name in `src/components/diagrams`. It carries its own text alternative. */
  | { type: "diagram"; name: string; caption: string };

export type ProjectKind = "github" | "paper" | "capstone";

/**
 * GitHub projects own repos, and their commits become stars. Papers and the capstone
 * have no repos (so no stars) and link out to wherever they are published instead.
 */
export type Project = {
  id: string;
  title: string;
  tint: string;
  kind: ProjectKind;
  repos: string[];
  summary?: string;
  links?: { label: string; href: string }[];
};
