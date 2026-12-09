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

  {
    id: "trust-as-resource",
    title: "Trust as a resource AI products borrow and rarely repay",
    tint: "#ff9fb2",
    kind: "paper",
    repos: [],
    summary: "Most AI products are designed to maximize user confidence, but the research on automation trust says that is the wrong goal. Trust that outruns a system's actual capabilities does not last.",
  },
  {
    id: "tt-auditor",
    title: "Can a machine apply a structured conformance method? Notes from training AI on Trusted Tester",
    tint: "#ffb680",
    kind: "paper",
    repos: [],
    summary:
      "The DHS Trusted Tester method was designed for people. When you replace the person with an AI, the procedure survives, but the judgment does not transfer. What breaks, and where, turns out to be more instructive than what works.",
  },
  {
    id: "accessible-design-systems",
    title: "For Accessibility, Design Systems Are a Problem.",
    tint: "#f5e08f",
    kind: "paper",
    repos: [],
    summary:
      "Most design systems treat accessibility as something you can measure on the visual surface, a contrast ratio here, a labeled component there. The failures that keep the web inaccessible live in the interaction layer those systems never specify.",
  },
  {
    id: "human-in-the-loop",
    title: "Human in the Loop, Expert Out of Practice",
    tint: "#b7f08f",
    kind: "paper",
    repos: [],
    summary:
      "Every serious AI deployment ends with the same safety clause: a human reviews the output. That clause assumes the reviewer's expertise is a fixed quantity. Forty years of automation research, and now the first clinical evidence, say it is not.",
  },
  // Placeholder: replace the title, summary and links.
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
