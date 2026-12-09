import type { Project } from "./types";

/** Everything showcased. GitHub projects list their repos ("owner/name"); the rest link out. */
export const projects: Project[] = [
  {
    id: "a11y-logger",
    title: "a11y-logger",
    tint: "#8fb8ff",
    kind: "github",
    repos: ["MyLightIsOn/a11y-logger-cloud", "MyLightIsOn/a11y-logger-v4", "MyLightIsOn/a11y-logger-web"],
  },
  { id: "panoply-english", title: "panoply-english", tint: "#ffc38f", kind: "github", repos: ["MyLightIsOn/panoply-english"] },
  { id: "practice-chinese", title: "practice-chinese", tint: "#9fe6c0", kind: "github", repos: ["MyLightIsOn/practice-chinese"] },
  { id: "cookie-dough", title: "cookie-dough", tint: "#d3a8ff", kind: "github", repos: ["MyLightIsOn/cookie-dough"] },

  // Placeholders: replace titles, summaries and links.
  {
    id: "paper-one",
    title: "Paper title one",
    tint: "#ff9fb2",
    kind: "paper",
    repos: [],
    summary: "A short description of this paper.",
    links: [{ label: "Read the paper", href: "#" }],
  },
  {
    id: "paper-two",
    title: "Paper title two",
    tint: "#f5e08f",
    kind: "paper",
    repos: [],
    summary: "A short description of this paper.",
    links: [{ label: "Read the paper", href: "#" }],
  },
  {
    id: "ai-capstone",
    title: "AI master's capstone",
    tint: "#8fe3e8",
    kind: "capstone",
    repos: [],
    summary: "A short description of the capstone project.",
    links: [
      { label: "Read the report", href: "#" },
      { label: "Slides", href: "#" },
    ],
  },
];

/** Only these have commits, so only these appear in the galaxy. */
export const galaxyProjects = projects.filter((p) => p.kind === "github");

/** Papers and the capstone, shown in their own group. */
export const writing = projects.filter((p) => p.kind !== "github");
