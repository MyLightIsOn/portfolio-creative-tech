import type { Project, ProjectKind } from "./types";

/** The four projects on the home page, in order. GitHub projects list their repos ("owner/name"). */
export const projects: Project[] = [
  {
    id: "axis-a11y",
    title: "Axis A11Y",
    kind: "github",
    discipline: "0→1 product design + engineering",
    skills: ["User research", "Product design", "Full-stack build", "Building with AI"],
    // Everything this case study covers: Axis, the a11y-logger product before it, and WCAG Picker.
    repos: [
      "MyLightIsOn/axis-a11y",
      "MyLightIsOn/a11y-logger-cloud",
      "MyLightIsOn/a11y-logger-v4",
      "MyLightIsOn/a11y-logger-web",
      "MyLightIsOn/a11y-logger-extension",
      "MyLightIsOn/wcag-picker",
    ],
    blurb: "A tool for logging accessibility issues and turning them into reports people can defend. I did the research, the design and the code.",
    summary:
      "Two years on one problem: logging accessibility issues and turning them into reports people can defend. A public experiment, a first product tested with 18 professionals, a restart, and the story-by-story process I now use to build Axis with AI.",
    links: [{ label: "Try WCAG Picker", href: "https://www.wcagpicker.com/" }],
  },
  {
    id: "inference-sandbox",
    title: "Inference Sandbox",
    kind: "github",
    discipline: "AI system design",
    skills: ["Multi-agent workflows", "Model comparison", "Node-based editor", "TypeScript"],
    repos: ["MyLightIsOn/dnd-ai-prototype", "MyLightIsOn/inference-sandbox"],
    blurb: "A canvas for wiring up multi-agent AI workflows, running them against real models and comparing the outputs side by side.",
    summary:
      "A visual, node-based editor for designing, running and evaluating multi-agent AI workflows. Connect prompts, agents, tools, routers and human review on a canvas, then run the same workflow against several models and compare what comes back.",
    links: [
      { label: "Open the live demo", href: "https://dnd-ai-prototype.vercel.app" },
      { label: "Code on GitHub", href: "https://github.com/MyLightIsOn/dnd-ai-prototype" },
    ],
    placeholder: true,
  },
  {
    id: "jewelry-app",
    title: "Jewelry App Design",
    kind: "design",
    discipline: "Design team leadership",
    skills: ["Team building", "Field research", "Information architecture", "UI design"],
    repos: [],
    blurb: "I built a design team from scratch, ran research in Hong Kong, and designed an admin portal and storefront for a jewelry consultancy.",
    summary:
      "Contract work for a jewelry consulting company: building a design team from scratch, researching in Hong Kong, and designing an admin portal and storefront for its sales consultants.",
  },
  {
    id: "kontexture-ui",
    title: "Kontexture UI",
    kind: "github",
    discipline: "Design systems engineering",
    skills: ["Design systems"],
    repos: ["MyLightIsOn/kontexture-ui"],
    blurb: "A design system, written up as a case study. The write-up is in progress.",
    summary: "A design system case study. The write-up is in progress.",
    links: [{ label: "Code on GitHub", href: "https://github.com/MyLightIsOn/kontexture-ui" }],
    placeholder: true,
  },
];

/** The four research articles. */
export const writing: Project[] = [
  {
    id: "trust-as-resource",
    title: "Trust as a resource AI products borrow and rarely repay",
    kind: "paper",
    repos: [],
    summary: "Most AI products are designed to maximize user confidence, but the research on automation trust says that is the wrong goal. Trust that outruns a system's actual capabilities does not last.",
  },
  {
    id: "tt-auditor",
    title: "Can a machine apply a structured conformance method? Notes from training AI on Trusted Tester",
    kind: "paper",
    repos: [],
    summary:
      "The DHS Trusted Tester method was designed for people. When you replace the person with an AI, the procedure survives, but the judgment does not transfer. What breaks, and where, turns out to be more instructive than what works.",
  },
  {
    id: "accessible-design-systems",
    title: "For Accessibility, Design Systems Are a Problem.",
    kind: "paper",
    repos: [],
    summary:
      "Most design systems treat accessibility as something you can measure on the visual surface, a contrast ratio here, a labeled component there. The failures that keep the web inaccessible live in the interaction layer those systems never specify.",
  },
  {
    id: "human-in-the-loop",
    title: "Human in the Loop, Expert Out of Practice",
    kind: "paper",
    repos: [],
    summary:
      "Every serious AI deployment ends with the same safety clause: a human reviews the output. That clause assumes the reviewer's expertise is a fixed quantity. Forty years of automation research, and now the first clinical evidence, say it is not.",
  },
];

/** What each kind of page is called. */
export const KIND: Record<ProjectKind, string> = { github: "Case study", design: "Case study", paper: "Paper" };

/** Only these have commits to show in the skyline. */
export const repoProjects = projects.filter((p) => p.repos.length > 0);

/** Everything with a page at /work/[id]. */
export const pages = [...projects, ...writing];
