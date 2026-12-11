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
  | { type: "h2" | "h3" | "p" | "ref" | "quote"; text: string }
  | { type: "ol" | "ul"; items: string[] }
  /** Portrait images are shown narrow unless `full` is set, for ones with small text. */
  | { type: "figure"; src: string; alt: string; width: number; height: number; caption: string; full?: boolean }
  /** A diagram drawn in code, by its name in `src/components/diagrams`. It carries its own text alternative. */
  | { type: "diagram"; name: string; caption: string };

export type ProjectKind = "github" | "design" | "research" | "paper" | "capstone";

/**
 * GitHub projects own repos, and their commits become stars. Everything else has no repos,
 * so no stars.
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
