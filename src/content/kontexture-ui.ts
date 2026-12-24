import type { Block } from "@/lib/types";

const IMG = "/work/kontexture-ui";
const REPO = "https://github.com/MyLightIsOn/kontexture-ui";
const BOARD = "https://github.com/users/MyLightIsOn/projects/15";
const RECORD = `${REPO}/blob/main/docs/decision-record.md`;
const CONTRAST_CARD = `${REPO}/issues/7`;
const COMPARISON = `${REPO}/blob/main/docs/spikes/2026-12-23-terrazzo-vs-style-dictionary.md`;

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Where it stands" },
  { type: "p", text: `I realized it's been a while since I built a design system from scratch as most of my recent jobs already had one and I was simply plugged into it. I decided to revisit the process from the beginning to refamiliarize myself with the process and also explore new tooling. This is a work in progress, written as of December 2026. I am recording all of the decisions as I go. Currently, the design tokens exist as files and as Figma variables, they build into CSS, and continuous integration checks them on every pull request. Nine of the 34 tasks on the public board are done as of December 24th. There are no components yet and nothing is published to npm. You can read the [code](${REPO}), the [decision record](${RECORD}) and the [board](${BOARD}).` },

  { type: "h2", text: "Background" },
  { type: "p", text: "The motivation for this came about as I was working on the Axis A11y app. That app will have an accompanying browser extension that will need to look like the web app. I started hacking away at a fairly crude design system when it occurred to me that this would be a good opportunity to explore design system creation in depth and to see what new techniques and tools exist around the process. I decided to name it Kontexture because a lot of my recent design system work has been using it to provide context to AI coding agents. That is the basis of this project: To learn how to create a design system for AI agents as well as designers that use AI. I’ve talked a lot about how design systems are a problem for accessibility and the project gives me a chance to explore different ways to mitigate the problems." },

  { type: "h2", text: "Setting things up" },
  { type: "p", text: "Before porting anything from the previous crude version, I audited the old UI library first. It had 283 unit tests and 126 story tests, and all of them passed. However, the off state of its Switch component had a contrast of 1.01:1 on a card in dark mode, where WCAG asks for 3:1. It turns out that the tests listed which colors were paired but never calculated a ratio. Rookie mistake!" },
  { type: "p", text: "While setting up the new repository I made another misstep. The story tests were supposed to run once in light mode and once in dark, but both runs were light. Both passed, so nothing looked wrong. I fixed the setup and added a check that fails if a run's theme is not the one it claims to be. Those two findings reminded me of why we write failing tests first and it shaped how I treat checks here going forward." },

  { type: "h2", text: "Foundation" },
  { type: "p", text: "The purpose of Axis A11y is to simplify the tedious process of accessibility testing. While this is a very technical process that relies on precision, mental fatigue is a real thing. That drove the creation of the principles of this design system: Precise, technical and calm. This approach includes things like panels on a quiet canvas to make visual separation easier and color (supported by shapes) only where it means something. Shadows are kept for things that float, like menus and dialogs. Corners are 2px on controls and 4px on panels." },
  { type: "p", text: "Accessibility is a hard requirement, but it is not an accessibility design system. Accessibility is central to user experience so the distinction isn’t necessary." },
  { type: "p", text: "Primary actions are ink: near-black in light mode and near-white in dark. Blue is reserved for links and focus. I also tested cobalt and indigo, which passed contrast as well. Cobalt is the fallback if ink turns out to feel too monochrome once real components exist." },
  { type: "p", text: "For type I compared Geist, Inter, IBM Plex and Atkinson Hyperlegible Next. Atkinson is known as an accessibility typeface, which would have pushed the framing I wanted to avoid. Plex was a close second. Inter won on looks, because it reads as fuller. Code is set in JetBrains Mono." },

  { type: "h2", text: "Tokens" },
  { type: "p", text: "The tokens live in the repository as JSON in the Design Tokens Community Group format, and they are the source of truth. There are two tiers. Primitives are raw values, such as color ramps and spacing steps. Semantic tokens name a role, such as the background of a primary button on hover. Components will only read the semantic ones, and a semantic name never contains a color or a mode." },
  { type: "figure", src: `${IMG}/primitive-color.webp`, width: 1344, height: 858, full: true, alt: "Primitive color ramps: two neutrals named sand and slate with 13 steps each, blue, red, amber and green with 11 steps each, then white, black and four transparent blacks.", caption: "The primitive ramps. Sand is the light neutral and slate is the dark one" },
  { type: "p", text: "Light and dark were designed together from the first token. Both files define the same 52 color roles, so neither mode is derived from the other." },
  { type: "figure", src: `${IMG}/semantic-color.webp`, width: 1344, height: 1148, full: true, alt: "The semantic color roles shown twice, on a light eggshell background and on a near-black one. Both list the same groups: surface, text, border, action, feedback and interaction.", caption: "The same semantic roles in light and dark" },
  { type: "p", text: `Fifty color pairs have a minimum contrast they must meet in each mode: 4.5:1 for text and 3:1 for graphics such as borders and icons. All of them pass, however the closest call is the border of a control on the light canvas, at 3.21:1. The script that checked this is not in the repository yet, so nothing stops a later change from breaking a pair. Putting that check into continuous integration is still [a card on the board](${CONTRAST_CARD}).` },
  { type: "p", text: "Figma mirrors the repository with 239 variables, nine text styles and a specimen page. The two images above come from it. For now the sync is manual and runs one way, from the repository to Figma." },

  { type: "h2", text: "From tokens to CSS" },
  { type: "p", text: `As part of the testing new tools approach, I ran Terrazzo and Style Dictionary on the real token files before committing to either. From the separate files for each mode, they produced the same CSS. The difference showed up with a resolver file, which says which token files make up light and which make up dark. Terrazzo built both modes from it, but Style Dictionary wrote an empty block and reported success. The [comparison](${COMPARISON}) is in the repository.` },
  { type: "p", text: "I also broke the input on purpose, eight different ways, to see what would happen. Each one was a single mistake planted in the token files. Terrazzo stopped the build for four of them: a reference to a token that does not exist, references that loop back on each other, a reference to the wrong type of token, and a size written as the text \"4px\"." },
  { type: "p", text: "It let the other four through and reported success. A token with an unknown type was left out of the CSS. When two files defined the same token, the last one won. When two token names turned into the same CSS variable, only one was written. A token missing from one mode, say dark, raised no complaint. So the build runs my own checks first and stops if they fail. Those checks cover all eight." },
  { type: "p", text: "The output is one CSS file. Sizes come out in rem, and light values apply to both the page root and a shadow host. Dark mode is one attribute, data-kx-theme=\"dark\". Without it you get light, even when the operating system is set to dark." },

  { type: "h2", text: "What I left out" },
  { type: "p", text: "Severity levels, issue statuses and a color for AI-written content are not in this version. They belong to particular products, so those products will define them first. Bringing them into the system later will take a proposal, a decision on whether they belong in the core, new color ramps, contrast pairs and release notes. That is how a mature system absorbs what its users invent, and I might as well approach this the same way." },

  { type: "h2", text: "Why web components" },
  { type: "p", text: "My first choice was React with a headless library, Base UI. It was the fastest way to get real components, and I ran a throwaway test to see what it would handle for me. It connected labels and error messages well, but it also let a select ship with no accessible name." },
  { type: "p", text: "The browser extension was a key factor in my final decision. An overlay injected into someone else's page shares that page's document, so the page's styles reach the overlay and the overlay's styles reach the page. A shadow root stops those rules in both directions, so an overlay needs one whatever framework it uses. Popup menus in React libraries usually render outside that root, where they lose their styles." },
  { type: "diagram", name: "shadow-boundary", caption: "What a shadow root changes for an overlay" },
  { type: "p", text: "So the components will be web components, written in Lit. Besides, I wanted to learn Lit anyway so why not now. There are real costs to this though. I have to write menus, comboboxes and focus management by hand, and ARIA references cannot cross a shadow boundary. I took that on because I want to understand what happens underneath and to have more control over the components." },
  { type: "p", text: "The boundary problem I will solve by composing at the component boundary, but making sure to not cross it. A field owns its label, control and error message inside a single shadow root, so every ARIA reference stays in one place." },
  { type: "p", text: "I will build the first button twice, in plain JavaScript and then in Lit, to see what Lit is actually doing for me. I will do this with a few components for the sake of comparison." },

  { type: "h2", text: "The rest of the stack" },
  { type: "p", text: "Component behavior lives in plain TypeScript controllers that do not depend on any element. Styles are plain CSS that reads the tokens, because utility frameworks do not fit well inside a shadow root. The repository is a set of pnpm workspaces, and I will add a build orchestrator only if builds get slow." },
  { type: "p", text: "Storybook will be the workbench, and the writing stays on a separate site. Tests run on Vitest today. Playwright and axe join when there are components to test. The code and tokens are MIT licensed. The fonts keep their own licenses." },

  { type: "h2", text: "Working in the open" },
  { type: "p", text: "Every decision is labelled Decided, Provisional, Open or Proposed, with the alternatives and the reason. Of the 26 in the index, 25 are Decided. The one that is Provisional is ink as the accent, which I will look at again after real use." },
  { type: "p", text: `The [board](${BOARD}) turns that record into 34 tasks. There are no dates. Cards are ordered by what depends on what, and each one says what done looks like. Changes reach the main branch only through a pull request that passes its checks.` },
  { type: "figure", src: `${IMG}/board.webp`, width: 1150, height: 727, full: true, alt: "The project board with four columns. Backlog holds 28 cards, Ready holds 6, and In progress and Done are empty.", caption: "The board on the day it was created" },

  { type: "h2", text: "What's next" },
  { type: "p", text: "A test on a deliberately hostile web page comes first. It puts a panel and a menu inside a shadow root and records what leaks, whether focus behaves, and whether a native label can reach a custom input. That answers most of the open technical questions before I build any components. The two buttons come after it. The contrast check is also still to be done. Once the design system exists, I plan to build AI tooling for design around it." },
];
