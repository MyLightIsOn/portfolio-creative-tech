import type { Project, ProjectKind } from "./types";

/** The four projects on the home page, in order. GitHub projects list their repos ("owner/name"). */
export const projects: Project[] = [
  {
    id: "axis-a11y",
    hue: "red",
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
    id: "inference-lab",
    hue: "blue",
    title: "Inference Lab",
    kind: "github",
    discipline: "AI system design",
    skills: ["Model evaluation", "Multi-agent workflows", "AI observability", "TypeScript"],
    repos: ["MyLightIsOn/agent-workflow-sandbox"],
    blurb: "A canvas for building multi-agent AI workflows, running them on real models, and comparing speed, cost and output side by side.",
    summary:
      "An open-source visual editor for building, running and evaluating multi-agent AI workflows. I built it to test models and prompts for an AI tool at work without sending every experiment through code review, and used it to report speed, cost and output quality to the people deciding whether the tool was worth building.",
    links: [
      { label: "Try Inference Lab", href: "https://agent-workflow-sandbox.vercel.app/" },
      { label: "Code on GitHub", href: "https://github.com/MyLightIsOn/agent-workflow-sandbox" },
    ],
  },
  {
    id: "jewelry-app",
    hue: "yellow",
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
    hue: "green",
    title: "Kontexture UI",
    kind: "github",
    discipline: "Design systems engineering",
    skills: ["Design tokens", "Web components", "Accessibility", "Figma"],
    repos: ["MyLightIsOn/kontexture-ui"],
    blurb: "A design system for React apps and browser extensions, built in the open. Tokens first, components next.",
    summary:
      "An open design system for web apps and browser extensions. So far: the decisions, the tokens in light and dark, a checked CSS build, the Figma variables and a public board. Components come next.",
    links: [
      { label: "Code on GitHub", href: "https://github.com/MyLightIsOn/kontexture-ui" },
      { label: "Project board", href: "https://github.com/users/MyLightIsOn/projects/15" },
    ],
  },
];

/** The four research articles. */
export const writing: Project[] = [
  {
    id: "trust-as-resource",
    hue: "red",
    title: "Trust as a resource AI products borrow and rarely repay",
    kind: "paper",
    repos: [],
    summary: "Most AI products are designed to maximize user confidence, but the research on automation trust says that is the wrong goal. Trust that outruns a system's actual capabilities does not last.",
  },
  {
    id: "tt-auditor",
    hue: "blue",
    title: "Can a machine apply a structured conformance method? Notes from training AI on Trusted Tester",
    kind: "paper",
    repos: [],
    summary:
      "The DHS Trusted Tester method was designed for people. When you replace the person with an AI, the procedure survives, but the judgment does not transfer. What breaks, and where, turns out to be more instructive than what works.",
  },
  {
    id: "accessible-design-systems",
    hue: "yellow",
    title: "For Accessibility, Design Systems Are a Problem.",
    kind: "paper",
    repos: [],
    summary:
      "Most design systems treat accessibility as something you can measure on the visual surface, a contrast ratio here, a labeled component there. The failures that keep the web inaccessible live in the interaction layer those systems never specify.",
  },
  {
    id: "human-in-the-loop",
    hue: "green",
    title: "Human in the Loop, Expert Out of Practice",
    kind: "paper",
    repos: [],
    summary:
      "Every serious AI deployment ends with the same safety clause: a human reviews the output. That clause assumes the reviewer's expertise is a fixed quantity. Forty years of automation research, and now the first clinical evidence, say it is not.",
  },
];

/** What each kind of page is called. */
export const KIND: Record<ProjectKind, string> = { github: "Case study", design: "Case study", paper: "Paper" };

/** Everything with a page at /work/[id]. */
export const pages = [...projects, ...writing];
