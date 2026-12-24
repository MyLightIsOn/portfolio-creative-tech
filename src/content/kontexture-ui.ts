import type { Block } from "@/lib/types";

const IMG = "/work/kontexture-ui";
const REPO = "https://github.com/MyLightIsOn/kontexture-ui";
const BOARD = "https://github.com/users/MyLightIsOn/projects/15";
const RECORD = `${REPO}/blob/main/docs/decision-record.md`;
const COMPARISON = `${REPO}/blob/main/docs/spikes/2026-12-23-terrazzo-vs-style-dictionary.md`;

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Where it stands" },
  { type: "p", text: `This is a work in progress, written as of December 2026. The decisions are recorded. The design tokens exist as files and as Figma variables, they build into CSS, and continuous integration checks them on every pull request. Nine of the 34 tasks on the public board are done. There are no components yet and nothing is published to npm. You can read the [code](${REPO}), the [decision record](${RECORD}) and the [board](${BOARD}).` },

  { type: "h2", text: "Background" },
  { type: "p", text: "Kontexture UI started as the shared component library for A11y Logger, a tool I built for logging accessibility issues. I decided to turn it into its own public design system, one I can also reach for when I prototype. It is meant for web apps and browser extensions built in React." },
  { type: "p", text: "Before porting anything, I audited the old library. It had 283 unit tests and 126 story tests, and all of them passed. The off state of its switch had a contrast of 1.01:1 on a card in dark mode, where WCAG asks for 3:1. The tests listed which colors were paired but never calculated a ratio." },
  { type: "p", text: "I found a second problem like it while setting up the new repository. The story tests were supposed to run once in light mode and once in dark, but both runs were light. Both passed, so nothing looked wrong. I fixed the setup and added a check that fails if a run's theme is not the one it claims to be. Those two findings shaped how I treat checks here: a check has to measure the thing, and I want proof that it can fail." },

  { type: "h2", text: "The plan I threw out" },
  { type: "p", text: "The first plan for this project was drafted by AI. It assumed far too much, and it assumed wrong. It arrived with a name, a teal visual direction and a 12-week timeline. I dropped all three and kept its list of components, which was reasonable. Then I worked through the decisions one at a time, with the alternatives in front of me." },

  { type: "h2", text: "What it should feel like" },
  { type: "p", text: "Precise, technical and calm. Panels on a quiet canvas, separated by borders, with color only where it means something. Shadows are kept for things that float, like menus and dialogs. Corners are 2px on controls and 4px on panels." },
  { type: "p", text: "Accessibility is a hard requirement, but I chose not to brand this as an accessibility design system. I want it judged as a design system, with accessibility central to how it is built." },
  { type: "p", text: "Primary actions are ink: near-black in light mode and near-white in dark. Blue is reserved for links and focus. I also tested cobalt and indigo, which passed contrast too. Cobalt is the fallback if ink turns out to feel too monochrome once real components exist." },
  { type: "p", text: "For type I compared Geist, Inter, IBM Plex and Atkinson Hyperlegible Next. Atkinson is known as an accessibility typeface, which would have pushed the framing I wanted to avoid. Plex was a close second. Inter won on looks, because it reads as fuller. Code is set in JetBrains Mono." },

  { type: "h2", text: "Tokens" },
  { type: "p", text: "The tokens live in the repository as JSON in the Design Tokens Community Group format, and they are the source of truth. There are two tiers. Primitives are raw values, such as color ramps and spacing steps. Semantic tokens name a role, such as the background of a primary button on hover. Components will only read the semantic ones, and a semantic name never contains a color or a mode." },
  { type: "figure", src: `${IMG}/primitive-color.webp`, width: 1344, height: 858, full: true, alt: "Primitive color ramps: two neutrals named sand and slate with 13 steps each, blue, red, amber and green with 11 steps each, then white, black and four transparent blacks.", caption: "The primitive ramps. Sand is the light neutral and slate is the dark one" },
  { type: "p", text: "Light and dark were designed together from the first token. Both files define the same 52 color roles, so neither mode is derived from the other." },
  { type: "figure", src: `${IMG}/semantic-color.webp`, width: 1344, height: 1148, full: true, alt: "The semantic color roles shown twice, on a light eggshell background and on a near-black one. Both list the same groups: surface, text, border, action, feedback and interaction.", caption: "The same semantic roles in light and dark" },
  { type: "p", text: "Fifty color pairs have a minimum contrast they must meet in each mode: 4.5:1 for text and 3:1 for graphics such as borders and icons. All of them pass. The closest call is the border of a control on the light canvas, at 3.21:1. The script that checked this is not in the repository yet, so nothing stops a later change from breaking a pair. Putting that check into continuous integration is still a card on the board." },
  { type: "p", text: "Figma mirrors the repository with 239 variables, nine text styles and a specimen page. The two images above come from it. For now the sync is manual and runs one way, from the repository to Figma." },

  { type: "h2", text: "From tokens to CSS" },
  { type: "p", text: `I ran Terrazzo and Style Dictionary on the real token files before committing to either. From the separate files for each mode, they produced the same CSS. The difference showed up with a resolver file, which says which token files make up light and which make up dark. Terrazzo built both modes from it. Style Dictionary wrote an empty block and reported success. The [comparison](${COMPARISON}) is in the repository.` },
  { type: "p", text: "I also broke the input on purpose, eight different ways. Terrazzo let four of them through, including a path missing from one mode. So the build runs my own checks first and stops if they fail. Those checks cover all eight." },
  { type: "p", text: "The output is one CSS file. Sizes come out in rem, and light values apply to both the page root and a shadow host. Dark mode is one attribute, data-kx-theme=\"dark\". Without it you get light, even when the operating system is set to dark." },

  { type: "h2", text: "What I left out" },
  { type: "p", text: "Severity levels, issue statuses and a color for AI-written content are not in this version. They belong to particular products, so those products will define them first. Bringing them into the system later will take a proposal, a decision on whether they belong in the core, new color ramps, contrast pairs and release notes. That is how a mature system absorbs what its users invent, and I want to do it for real." },

  { type: "h2", text: "Why web components" },
  { type: "p", text: "My first choice was React with a headless library, Base UI. It was the fastest way to get real components, and I ran a throwaway test to see what it would handle for me. It connected labels and error messages well. It also let a select ship with no accessible name and said nothing." },
  { type: "p", text: "The browser extension changed the answer. An overlay injected into someone else's page shares that page's document, so the page's styles reach the overlay and the overlay's styles reach the page. A shadow root stops those rules in both directions, so an overlay needs one whatever framework it uses. Popup menus in React libraries usually render outside that root, where they lose their styles." },
  { type: "diagram", name: "shadow-boundary", caption: "What a shadow root changes for an overlay" },
  { type: "p", text: "So the components will be web components, written in Lit. The cost is real. I have to write menus, comboboxes and focus management by hand, and ARIA references cannot cross a shadow boundary. I took that on because I want to understand what happens underneath and to have more control over the components." },
  { type: "p", text: "The boundary problem gets one rule: compose at the component boundary, never across it. A field owns its label, control and error message inside a single shadow root, so every ARIA reference stays in one place." },
  { type: "p", text: "I will build the first button twice, in plain JavaScript and then in Lit, to see what Lit is actually doing for me." },

  { type: "h2", text: "The rest of the stack" },
  { type: "p", text: "Component behavior lives in plain TypeScript controllers that do not depend on any element. Styles are plain CSS that reads the tokens, because utility frameworks do not fit well inside a shadow root. The repository is a set of pnpm workspaces, and I will add a build orchestrator only if builds get slow." },
  { type: "p", text: "Storybook will be the workbench, and the writing stays on a separate site. Tests run on Vitest today. Playwright and axe join when there are components to test. The code and tokens are MIT licensed. The fonts keep their own licenses." },

  { type: "h2", text: "Working in the open" },
  { type: "p", text: "Every decision is labelled Decided, Provisional, Open or Proposed, with the alternatives and the reason. Of the 26 in the index, 25 are Decided. The one that is Provisional is ink as the accent, which I will look at again after real use." },
  { type: "p", text: `The [board](${BOARD}) turns that record into 34 tasks. There are no dates. Cards are ordered by what depends on what, and each one says what done looks like. Changes reach the main branch only through a pull request that passes its checks.` },
  { type: "figure", src: `${IMG}/board.webp`, width: 1150, height: 727, full: true, alt: "The project board with four columns. Backlog holds 28 cards, Ready holds 6, and In progress and Done are empty.", caption: "The board on the day it was created" },

  { type: "h2", text: "What's next" },
  { type: "p", text: "A test on a deliberately hostile web page comes first. It puts a panel and a menu inside a shadow root and records what leaks, whether focus behaves, and whether a native label can reach a custom input. That answers most of the open technical questions before I build any components. The two buttons come after it. The contrast check is also still to do." },
  { type: "p", text: "Once the design system exists, I plan to build AI tooling for design around it. That tooling may or may not warn people when a change breaks accessibility. I have not decided." },
];
