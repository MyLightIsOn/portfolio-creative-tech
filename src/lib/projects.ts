import type { Project } from "./types";

/** Everything showcased. GitHub projects list their repos ("owner/name"); the rest link out. */
export const projects: Project[] = [
  {
    id: "axis-a11y",
    title: "Axis A11y",
    tint: "#6fc3ff",
    kind: "github",
    // Everything this case study covers: Axis, the a11y-logger product before it, and WCAG Picker.
    repos: [
      "MyLightIsOn/axis-a11y",
      "MyLightIsOn/a11y-logger-cloud",
      "MyLightIsOn/a11y-logger-v4",
      "MyLightIsOn/a11y-logger-web",
      "MyLightIsOn/a11y-logger-extension",
      "MyLightIsOn/wcag-picker",
    ],
    summary:
      "Two years on one problem: logging accessibility issues and turning them into reports people can defend. A public experiment, a first product tested with 18 professionals, a restart, and the story-by-story process I now use to build Axis with AI.",
    links: [{ label: "Try WCAG Picker", href: "https://www.wcagpicker.com/" }],
  },
  {
    id: "panoply-english",
    title: "Panoply English",
    tint: "#ffc38f",
    kind: "github",
    repos: ["MyLightIsOn/panoply-english"],
    summary:
      "My niece in Hong Kong wanted to learn about the human body, but we couldn't find an English book for her. What began as one book is now an app for making them, shaped by what she asked for.",
  },
  {
    id: "mobile-mystery-house",
    title: "Mobile Mystery House",
    tint: "#c9a2ff",
    kind: "github",
    repos: ["MyLightIsOn/mobile-a11y-101"],
    summary:
      "An escape room you can only solve with a phone screen reader, built to show designers at T-Mobile what using one is like. About 200 people joined the talk, 73% of the sessions that morning solved all six puzzles, and the design team added it to their onboarding.",
    links: [{ label: "Play Mobile Mystery House", href: "https://a11ymysteryhouse.com/" }],
  },
  { id: "cookie-dough", title: "cookie-dough", tint: "#d3a8ff", kind: "github", repos: ["MyLightIsOn/cookie-dough"] },

  {
    id: "mandarin-app",
    title: "Mandarin Learning App",
    tint: "#ff9a8a",
    kind: "github",
    repos: [
      "MyLightIsOn/practice-chinese",
      "MyLightIsOn/practice-chinese_archived",
      "MyLightIsOn/practice_chinese_archived",
      "MyLightIsOn/practice-chinese-poc",
      "MyLightIsOn/practice-chinese-fastapi",
      "MyLightIsOn/chinese-poc-strapi",
    ],
    summary:
      "A Chinese dictionary and AI exercise generator for Mandarin learners, designed around the problems I ran into in five years of studying with other apps.",
    links: [
      { label: "Proof of concept on GitHub", href: "https://github.com/MyLightIsOn/practice-chinese-poc" },
      { label: "API on GitHub", href: "https://github.com/MyLightIsOn/practice-chinese-fastapi" },
    ],
  },

  {
    id: "jewelry-app",
    title: "Jewelry Retail Application",
    tint: "#f0b6e8",
    kind: "design",
    repos: [],
    summary:
      "Contract work for a jewelry consulting company: building a design team from scratch, researching in Hong Kong, and designing an admin portal and storefront for its sales consultants.",
  },

  {
    id: "a11y-governance",
    title: "Accessibility Governance",
    tint: "#a9b4ff",
    kind: "research",
    repos: [],
    summary:
      "A way to make accessibility approachable for product teams: six core heuristics that can be introduced gradually, used for quick reviews and carried into design handoffs.",
  },

  {
    id: "ai-policy-brief",
    title: "Indiana DOE AI Policy Brief",
    tint: "#7fd6c2",
    kind: "research",
    repos: [],
    summary:
      "A policy brief I wrote and designed for my master's coursework on bringing AI into Indiana's K-12 schools: the benefits, the risks around ethics, privacy and teacher training, and two recommendations.",
    links: [{ label: "Download the PDF (1.8 MB)", href: "/work/ai-policy-brief/indiana-ai-policy-brief.pdf" }],
  },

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
  {
    id: "ai-capstone",
    title: "Robi: a bilingual storybook companion",
    tint: "#8fe3e8",
    kind: "capstone",
    repos: [],
    summary:
      "My AI master's capstone: a prototype that reads bilingual math storybooks aloud and helps parents start math conversations at home, in English, Spanish or both. It runs on a laptop, and it is not ready for children yet.",
  },
];

/** Only these have commits, so only these appear in the galaxy. Most have no page yet. */
export const galaxyProjects = projects.filter((p) => p.kind === "github");

/** The Projects menu section: Axis A11y, Panoply English and Mobile Mystery House, then the Mandarin app and the jewelry case study (no repos, so no stars). */
export const featuredProjects = projects.filter((p) => p.id === "axis-a11y" || p.id === "panoply-english" || p.id === "mobile-mystery-house" || p.id === "mandarin-app" || p.kind === "design");

/** Research and strategy work, including the capstone. */
export const research = projects.filter((p) => p.kind === "research" || p.kind === "capstone");

export const writing = projects.filter((p) => p.kind === "paper");

/** Everything in the menu, and so everything with a page at /work/[id]. */
export const pages = [...featuredProjects, ...research, ...writing];
