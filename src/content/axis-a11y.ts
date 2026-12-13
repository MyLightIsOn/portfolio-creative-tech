import type { Block } from "@/lib/types";

const IMG = "/work/axis-a11y";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Background" },
  { type: "p", text: "Part of my career has been in inclusive design and development, starting inclusive design programs at 2 companies, often as the only experienced accessibility person there. A large share of that job is paperwork. This would be logging issues for product teams, writing reports for executives, and producing the conformance documents that customers and procurement ask for." },
  { type: "p", text: "In late 2024 I had a hunch about that paperwork. Logging an accessibility issue well is slow. You describe the problem, work out which WCAG criteria it fails, judge the severity, and write technical details so an engineer can act on it. Most people do this in spreadsheets as there is no dedicated software for this task. I thought maybe I could build my own software that could take most of that work away." },
  { type: "p", text: "This page covers what happened over the next two years. It started with one small experiment, and turned into two products, a research paper, and a restart. Axis is the current version, and the second half of this page is about how I am building it." },

  { type: "h2", text: "A year of building from my own perspective" },
  { type: "p", text: "The first version of A11y Logger dates from January 2025. I rebuilt it several times that year, changing the back end, the data model and the front end as I learned what I wanted. Each version was better than the last, and each was built with the same approach. I just imagined how I would use it and built that because at the time, I was only building it for myself." },
  { type: "figure", src: `${IMG}/a11y-dashboard.webp`, width: 3152, height: 3314, alt: "A11y Logger dashboard with counts of open critical issues, issues ready for retest, assessments in progress, issues resolved this month and active projects, a three-month activity chart, charts of issues by severity and POUR principle, and a table of WCAG criteria.", caption: "Early version of A11y Logger" },
  { type: "p", text: "By the end of 2025 I had a working product and an itching curiosity to see if anyone else wanted it." },

  { type: "h2", text: "Testing the idea with WCAG Picker" },
  { type: "p", text: "Before putting more time in, I wanted proof. So I took the smallest piece of the idea and made it a public tool. [WCAG Picker](https://www.wcagpicker.com/) does one thing: you describe an accessibility issue in plain words, and it returns the likely WCAG criteria, a severity, and a summary you can paste into a ticket. It allows you to export reports from the logged issues and provides useful stats." },
  { type: "figure", src: `${IMG}/wcag-picker.webp`, width: 2560, height: 1520, alt: "WCAG Criteria Picker. A text box asks for a description of an accessibility issue, with fields for device and assistive technology. A notice says results should be reviewed by a human.", caption: "WCAG Picker: describe the issue, get the criteria" },
  { type: "p", text: "I posted about it on LinkedIn twice, once in January 2026 and once in May then stopped promoting it. It has been used every month since." },
  {
    type: "ul",
    items: [
      "298 issues described so far (As of Dec 11, 2026), with about 80 in the launch month.",
      "About a quarter of people answered the \"Was this helpful?\" prompt and all of them said yes.",
      "The total AI cost for all 298 requests was $0.35. That number later shaped the free tier in Axis: at about a tenth of a cent per use, AI drafting can be given away generously.",
    ],
  },
  { type: "figure", src: `${IMG}/wcag-picker-usage.png`, width: 1250, height: 700, alt: "Three charts from the WCAG Picker admin dashboard. Requests per month in 2026 start near 80 in January, drop to about 12, rise to about 48 in May, and taper to a few by December. The most common criterion is 4.1.2, followed by 2.4.7, 1.3.1 and 2.1.1. The most common category is keyboard and focus, followed by ARIA and name, role, value.", caption: "A year of WCAG Picker use: requests per month, and what people describe most" },
  { type: "p", text: "The tool also showed me how people describe accessibility problems when nobody gives them a form. They write one or two plain sentences. The largest group is about keyboard and focus behavior, and the criterion that comes up most is 4.1.2 Name, Role, Value by a wide margin. That is the workflow both later products are built around. Users say what they saw, and let the software do the lookup." },

  { type: "h2", text: "Going all in on A11y Logger" },
  { type: "p", text: "A11y Logger grouped issues into assessments and projects, used AI to expand a short description into a complete issue, and generated reports from the issues, including a draft VPAT. The report generator ran six audience-specific summaries in parallel and merged them, a pattern adapted from Anthropic's parallelization workflow." },
  { type: "p", text: "I ran a moderated, remote, within-subject study with 18 accessibility professionals, each with at least two years of experience and each using spreadsheets, Notion or Word for this work. Ten of them logged issues on a test site with 20 planted problems. Eight produced VPATs from a prepared issue list. Both groups compared A11y Logger against their current method in timed blocks." },
  {
    type: "ul",
    items: [
      "The usability score (SUS) was 79.1 for A11y Logger and 66.2 for people's current tools.",
      "6 of the 8 participants who produced VPATs accepted the AI-written conformance text without editing. The other 2 made edits, but nobody rewrote it.",
    ],
  },
  { type: "diagram", name: "logger-timing", caption: "Time to log by difficulty" },
  {
    type: "ul",
    items: [
      "*Easy issues: 5% more time.* No advantage. Experts log simple issues fast regardless of tool.",
      "*Medium issues: 24% less time.* Clear win. WCAG suggestions and structured fields reduce lookup friction.",
      "*Hard issues: 24% less time.* Largest absolute gain (96 seconds). Multi-criteria issues benefit most.",
    ],
  },
  { type: "p", text: "The finding I learned the most from was where the tool did not help. On simple issues with one obvious criterion, A11y Logger was no faster than a spreadsheet. All of its advantage came from the medium and hard issues, about 60% of those logged, which need research across several criteria." },

  { type: "h2", text: "What the feedback asked for" },
  { type: "p", text: "I presented the tool and the study to my accessibility team at T-Mobile. Between that room and the study sessions, the same requests kept coming up." },
  {
    type: "ul",
    items: [
      "*Sharing and roles.* People wanted to give outside viewers access and to control who could do what.",
      "*Working together.* Several people log issues on the same project. I had built a tool for one person.",
      "*Jira.* They wanted statuses and workflows that matched how their tickets already moved, and an integration was the most requested feature.",
      "*The VPAT.* This was the part people liked most. They wanted finer control over the document and a real way to publish it.",
    ],
  },
  { type: "p", text: "I had initially built a logger for an individual, shaped by how I work. The people I tested with work in teams, inside companies, with a ticket system they do not control. A11y Logger's data model and screens assumed none of that. Adding all that on top would have meant fighting my own foundation, so I started over. The new product is called Axis." },

  { type: "h2", text: "The research in between" },
  { type: "p", text: "While this was happening I was writing [Trust as a resource AI products borrow and rarely repay](/work/trust-as-resource). Its argument is that AI products are designed to make people confident, and that confidence beyond what the system can do does not last." },
  { type: "p", text: "My study had just shown me that 6 of 8 professionals accepted AI-written conformance text without changing a word. In a usability test that is a good result. In a legal document that a company hands to its customers, it is the exact risk the paper describes. So the paper set the rules for every AI feature in Axis:" },
  {
    type: "ul",
    items: [
      "Anything the AI writes is tagged \"AI draft\" until a person marks it reviewed.",
      "A report cannot be published while any AI draft is unreviewed, and the publisher's name goes on the published version.",
      "There is no \"mark all as reviewed\" button. A person approves each row.",
      "AI is never required. Every issue and every report can be written by hand.",
    ],
  },
  { type: "figure", src: `${IMG}/axis-acr.png`, width: 2560, height: 1360, alt: "Axis report editor. A row for criterion 1.1.1 has AI-drafted remarks and is marked Supports, with a warning that two counted issues remain.", caption: "The Axis report editor. The reviewer marked this row Supports, so the editor points out the two issues still counted against it" },

  { type: "h2", text: "Starting over on evidence" },
  { type: "p", text: "For Axis, I interviewed four accessibility program managers and two accessibility consultants about how they work, and combined that with my own experience in the role." },
  { type: "p", text: "My experience gave me the outline while the conversations with others filled in what I could not see. This was mostly workflows other people depend on that I had never used. The way Axis handles tickets comes from how some program manager runs their work in Jira. Sorting issues by what is waiting for a retest came out of those conversations too." },
  { type: "p", text: "From there, each step produced the input for the next:" },
  { type: "diagram", name: "axis-chain", caption: "How a conversation becomes a screen, and then instructions" },
  {
    type: "ul",
    items: [
      "*Journey maps.* One for the consultant and one for the in-house program manager, nine stages each, with a friction score per stage. One of the two worst stages for a program manager is answering a customer who wants a current VPAT.",
      "*Story inventory.* More than 220 user stories, one row per thing a person does, each with its roles and the states its screen needs: empty, loading, error, success. This list encompasses everything that came up in conversations, but all of it may not necessarily be used.",
      "*The wedge.* 49 of those stories, chosen as the first thing Axis sells: log issues as you test, and get a conformance report you can defend. It sits on that high-friction stage, and it is the part of A11y Logger people liked most.",
    ],
  },

  { type: "h2", text: "One story, start to finish" },
  { type: "p", text: "I am building Axis one story at a time. Here is one of them: retesting an issue after someone says it is fixed." },
  { type: "h3", text: "From a conversation to a row" },
  { type: "p", text: "The need came from the interviews. It became five rows in the story inventory. inventory: mark an issue ready for retest, see everything waiting, record the result, reopen an issue that regresses, and count only verified fixes in the report." },
  { type: "h3", text: "A short design" },
  { type: "p", text: "Each story gets a one-page design before any code. For recording a retest I compared three options: one large form with every field, status buttons with a free comment box as in Jira, or two buttons, Resolve and Reopen, that each open a short form. I picked the two buttons. The large form was heavier than the task needs, and the comment box loses what the tester used, which is the detail you need when a fix is disputed later." },
  { type: "h3", text: "The code is written by AI. The other steps are mine." },
  { type: "p", text: "I build with Claude Code. The most useful thing I have learned about AI coding is that small, focused tasks go better in every way. The AI works faster and makes fewer mistakes. Tests are easier to write. The code is short enough for me to read properly. And I can test the result in the interface in one sitting." },
  { type: "p", text: "That is why the story is the unit of work. It is the size at which I can still check everything the AI produced." },
  { type: "figure", src: `${IMG}/issue-retest.png`, width: 2560, height: 1440, alt: "Axis issue page for a low-contrast checkout button. The issue is marked Ready for retest, with who marked it and when, and two buttons: Resolve and Reopen.", caption: "An issue waiting for retest, with sample data" },
  { type: "h3", text: "Review" },
  { type: "p", text: "When a story is built I use it the way a user would, and I look at three things:" },
  {
    type: "ul",
    items: [
      "*Does it work?* Every state, including the error and empty ones.",
      "*How does it feel?* How long the task takes, and whether I am confused at any point.",
      "*Does it look right?* Against my own design rules, and against accessibility requirements, since this is a tool for accessibility people.",
    ],
  },
  { type: "p", text: "Checking every state is slow if you have to break things to see them, so I gave the prototype its own control panel. From it I can switch the workspace type, plan, user and language, make the AI fail or hit its limit, empty the data or stop it loading, and slow down responses. The screen changes to that state and I can judge it without touching code. The panel is not part of the product." },
  { type: "figure", src: `${IMG}/prototype-controls.webp`, width: 3118, height: 1916, alt: "Axis issue list with the Prototype controls panel open. The panel has menus for workspace type, plan, current user and language, counts of published ACRs and AI drafts used, switches for AI fails, AI limit reached, empty data and data failing to load, and response time fields.", caption: "Prototype controls, used to put a screen into the state being reviewed" },
  { type: "p", text: "The retest story changed twice in review. The first build split the workflow by plan: free accounts got a simple \"Mark fixed\" button and an upgrade notice. Using it, I saw that this gave free users a weaker definition of fixed, and a report has to be defensible whoever writes it. I made the workflow the same on both plans." },
  { type: "p", text: "The next day I renamed the statuses. \"Fixed\" claimed something nobody had checked yet. It became \"Ready for retest\", and \"Verified\" became \"Resolved\"." },
  { type: "h3", text: "How to use" },
  { type: "p", text: "Only after a story passes review do I write its instructions. By then I have done the task many times, so the steps take a few minutes. These are the steps for the retest queue, slightly shortened from the ones in the repository:" },
  {
    type: "ol",
    items: [
      "Open *Issues* from the main menu and set *Status* to *Ready for retest*.",
      "The list shows the most recently updated issues first. Select the *Last updated* column heading to put the oldest first.",
      "Use the other filters to narrow the queue, for example to one product or severity.",
      "To look at an issue, select its title for the side panel, then *View* to open the issue page.",
      "The page address holds the filter, so you can bookmark the queue or send it to a teammate.",
    ],
  },
  { type: "figure", src: `${IMG}/retest-queue.png`, width: 2560, height: 1600, alt: "Axis issue list filtered to Ready for retest. Four of 13 issues are showing, sorted by last updated, each with severity, criteria, asset and product.", caption: "The retest queue those steps describe" },
  { type: "p", text: "As I write this, 29 of the 49 wedge stories have been through that whole loop." },

  { type: "h2", text: "What the process caught" },
  { type: "p", text: "The record of what I changed and dropped is in the repository, with dates and reasons. A few examples:" },
  {
    type: "ul",
    items: [
      "*Instructions written too early.* The first plan had how-to steps for every story up front. I deleted them, because the screens did not exist yet and the steps were guesses. They came back with one rule: written only after review.",
      "*Bulk approval.* The inventory had a story for selecting every AI-drafted row and marking them all reviewed, to spare a solo reviewer the tedium. I dropped it. The document is a legal one, and the point of review is that someone read each row.",
      "*A crowded row.* Three worded buttons on each report row looked cluttered, so they became icon buttons. Then I tried a worded button again on a separate branch, to compare the two in use before choosing.",
      "*Stories that wait.* Test plans, design system tracking and global search are deferred, each with a reason written next to it. One says \"until Lawrence has spoken with more design teams.\"",
    ],
  },
  { type: "p", text: "None of these would have shown up in a specification. They showed up because each story was small enough to finish, use and judge." },

  { type: "h2", text: "Where it leads" },
  { type: "p", text: "The instructions are worth more than a help page. Each one is a tested description of how to do one task in the interface, tied to the story it serves. Together they will be the help section. They will also be what an AI inside Axis follows when someone asks it to do something: find the story that matches the request, and carry out the steps." },
  { type: "p", text: "The goal is an app that can be run by asking, in text or by voice. The groundwork is being laid one story at a time, by a person who has done each task by hand." },
  { type: "p", text: "The loop is still running. This month a program manager told me she would like Axis to show which Jira tickets have a comment waiting on her. \"I want to see what I have to do each day in regards to ticket management,\" she said. That story is not in the inventory yet, and it is not a priority. It will get a row, a reason and a place in line, like the rest." },
  { type: "p", text: "Axis is a working prototype today. Its back end is next." },
];
