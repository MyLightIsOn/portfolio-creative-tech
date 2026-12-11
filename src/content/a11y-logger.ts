import type { Block } from "@/lib/types";

const IMG = "/work/a11y-logger";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Background" },
  { type: "p", text: "During the product management portion of my career, I specifically worked in the realm of accessibility. One of the most useful, yet difficult aspects of this role was creating documentation for external audiences. These could be logging issues for product teams, creating reports for PMs and Product VPs, or compliance documentation for procurement." },
  { type: "figure", src: `${IMG}/a11y-dashboard.webp`, width: 1539, height: 931, alt: "A11y Logger dashboard with counts of open critical issues, assessments in progress and active projects, a six-month activity chart, and charts breaking down open issues.", caption: "A11y Bug Logger dashboard" },

  { type: "h2", text: "Problem" },
  { type: "p", text: "Accessibility issues are typically logged manually, often using spreadsheets. While tools exist to assist, many are unintuitive or cumbersome, especially when dealing with large volumes of issues." },
  { type: "p", text: "Additionally, accessibility reports can be overwhelming for non-technical stakeholders. They often require extra explanation to be actionable, which creates communication friction and slows down remediation." },
  { type: "p", text: "A Reddit discussion on logging accessibility issues highlights many of these shared frustrations within the accessibility community." },
  { type: "quote", text: "\"I'm just looking to see what was the best way to present them [a11y issues]. I have been using Excel so far but I'm searching for something a little bit more polished.\" — alekeuwu, Reddit User" },

  { type: "h2", text: "AI system design" },
  { type: "p", text: "The system began as a manual, multi-chat workflow I used to enrich issues and draft reports. It was then consolidated into a cohesive app experience that orchestrates AI calls server-side." },
  { type: "p", text: "The agent design is inspired by Anthropic's Parallelization workflow, adapted for two primary modes: a single master prompt that generates the executive summary and all personas, and a persona micro-prompt mode that runs six summaries in parallel and merges results." },
  { type: "figure", src: `${IMG}/parallelization.webp`, width: 934, height: 384, alt: "Parallelization workflow: one input fans out to three LLM calls, whose results an aggregator combines into one output.", caption: "Parallelization diagram (Source: Anthropic)" },
  { type: "p", text: "My system was built around four AI agents, each with a specific role:" },
  {
    type: "ul",
    items: [
      "*Issue Enrichment:* Expands titles and descriptions, suggests code-level fixes, and maps issues to WCAG criteria.",
      "*Report Generation (Master):* Produces an executive summary and six persona summaries in one pass with strict JSON output.",
      "*Report Generation (Personas):* Runs six persona micro-prompts in parallel, validates each, and merges into a final report with a separate executive summary.",
      "*Pattern Explainer (Optional):* Extracts recurring patterns (e.g., low contrast, missing labels) to improve clarity and impact estimation.",
    ],
  },

  { type: "h2", text: "Model design" },
  { type: "p", text: "The application's data model enables users to categorize and manage accessibility issues across multiple levels of context." },
  {
    type: "ul",
    items: [
      "*Issues:* The foundational element of the system. Users log individual accessibility problems, which serve as the core data for reports and analysis.",
      "*Assessments:* Assessments group related issues together. For instance, a large website might have separate assessments for different flows like signup or checkout. Reports can be generated at this level.",
      "*Projects:* Projects serve as containers for multiple assessments. This makes it easier to track accessibility efforts across an entire product or client.",
    ],
  },
  { type: "figure", src: `${IMG}/object-diagram.webp`, width: 842, height: 641, alt: "Data model: a project for a new site contains two assessments, Authentication and Transactions. Each assessment groups issues from two user flows, such as Sign Up and Forgot Password.", caption: "Data model diagram" },

  { type: "h2", text: "UI design" },
  { type: "p", text: "The user interface for this application was designed to be as simple and intuitive as possible. Think of it as a highly stripped-down version of JIRA that can be used effortlessly by both technical and non-technical users to log accessibility issues." },
  { type: "figure", src: `${IMG}/wireframe-assessment.webp`, width: 1128, height: 826, alt: "Wireframe of an assessment page: a written summary and issue list beside a pie chart, severity counts, dates, standard and status, with buttons to edit, generate a report or delete.", caption: "Assessment wireframe" },

  { type: "h2", text: "High-fidelity design" },
  { type: "p", text: "During the high-fidelity design phase, accessibility of the UI itself was a top priority. Large, bold fonts, clear focus and hover states, and high-contrast color palettes were employed to ensure usability for individuals with visual impairments." },
  { type: "p", text: "Keyboard navigation was also a key focus. Logging issues can be tedious, so every possible comfort and efficiency improvement was considered to make the experience more fluid and accessible." },
  { type: "figure", src: `${IMG}/hifi-assessment.webp`, width: 1553, height: 821, alt: "Assessment page for a patient portal audit, listing seven issues with severity and status beside a chart of issues by severity.", caption: "Assessment detail" },
  { type: "figure", src: `${IMG}/hifi-new-issue.webp`, width: 1538, height: 867, alt: "New issue form. A box at the top takes a plain description and a Generate with AI button fills in the empty fields. Screenshots and videos can be uploaded alongside.", caption: "New issue form" },
  { type: "figure", src: `${IMG}/hifi-report.webp`, width: 1540, height: 853, alt: "Report editor with an executive summary, top risks and quick wins, each with its own Generate button, beside the issues from the assessment.", caption: "Report view" },

  { type: "h2", text: "Technical" },
  { type: "p", text: "The MVP's stack was unified around Next.js (App Router) with Tailwind CSS, Supabase (PostgreSQL) for data and auth, OpenAI SDK for AI enrichment, and Cloudinary for image storage." },
  { type: "p", text: "AI features ran through server-side Next.js API routes: POST /api/reports/[assessmentId] built an assessment JSON, called the model using a master or persona mode, validated strict JSON, and returned a structured report. A GET /api/reports/[assessmentId] endpoint returned the latest saved report when persistence was enabled. Issue images were uploaded to Cloudinary, and URLs were stored in the database via Supabase." },
  { type: "p", text: "In the UI, the Assessment Details page included a \"Generate Report\" button. On success, users were taken to a Report Details dashboard that rendered the executive summary, persona summaries, and WCAG breakdown alongside issue statistics." },

  { type: "h2", text: "Usability study" },
  { type: "p", text: "To validate the tool against real-world accessibility workflows, I conducted a moderated, remote, within-subject comparative study with 18 accessibility professionals. All with at least 2+ years of experience currently using spreadsheets, Notion, or Word for issue documentation." },
  { type: "p", text: "Participants were split into two groups. Group A (10 participants) logged accessibility issues on a controlled test site containing 20 planted issues. Group B (8 participants) produced VPATs from a pre-built issue list, comparing A11y Logger against their current method in timed 15-minute blocks." },
  { type: "p", text: "Key findings:" },
  {
    type: "ul",
    items: [
      "24% reduction in mean logging time for medium issues (195s vs. 256s) and hard issues (312s vs. 408s)",
      "SUS score of 79.1 for A11y Logger vs. 66.2 for current tools",
      "AI-generated conformance narratives were accepted without editing by 68% of participants; the remaining 32% made only light word-level adjustments. No rewrites",
      "17 of 18 participants expressed interest in a paid cloud-hosted version",
      "Median willingness to pay: $120–$144 per seat/year",
      "Net Promoter Score: +44 (9 promoters, 8 passives, 1 detractor)",
    ],
  },
  { type: "figure", src: `${IMG}/research-slide.webp`, width: 1220, height: 689, alt: "Bar chart of mean seconds to log an issue, A11y Logger against current tool. Easy: 58 and 55. Medium: 195 and 256. Hard: 312 and 408. All issues: 163 and 206.", caption: "Time to log by difficulty" },
  { type: "p", text: "Participant quotes:" },
  { type: "quote", text: "\"That's actually better than what I would have written.\" — on an AI-drafted issue description" },
  { type: "quote", text: "\"A more structured version of what I already do in Sheets.\" — on the issue logging workflow" },
  { type: "p", text: "The most important insight: A11y Logger's value is proportional to issue complexity. It adds no meaningful advantage on simple, single-criterion issues. However, on the ~30% of issues requiring multi-criteria analysis and WCAG research, the accuracy and time improvements were significant." },

  { type: "h2", text: "Where it is now" },
  { type: "p", text: "A11y Logger was an MVP. It did much of what I wanted, but I built it in pieces, as a personal project without a firm direction. I am now rebuilding it as Axis, a more focused product with one job: log accessibility issues as you test, and get an Accessibility Conformance Report (ACR, the completed form of a VPAT) that you can defend." },
  { type: "p", text: "Issues can come in from the web app, a browser extension or Jira. AI can draft them, but it is never required." },
  { type: "figure", src: `${IMG}/axis-issues.png`, width: 2560, height: 1360, alt: "Axis issue list showing severity, status, WCAG criteria, source and testing method for each issue. One issue is tagged AI draft.", caption: "The Axis issue list, with sample data" },
  { type: "p", text: "The biggest change is how much the report asks of a person. Everything the AI writes stays labeled as a draft until someone reviews or edits it, and the report cannot be published until every draft has been through that step. People are still free to write the report however they want, but the editor flags likely problems, such as marking a criterion Supports while issues are still counted against it." },
  { type: "figure", src: `${IMG}/axis-acr.png`, width: 2560, height: 1360, alt: "Axis report editor. A row for criterion 1.1.1 has AI-drafted remarks and is marked Supports, with a warning that two counted issues remain.", caption: "The reviewer marked this row Supports, so the editor points out the two issues still counted against it" },
  { type: "p", text: "Axis is a working prototype today, with its backend still to be built." },
];
