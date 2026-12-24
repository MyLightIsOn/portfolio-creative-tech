/** The résumé page's jobs and the arithmetic that lays them out along the timeline. */
import type { Hue } from "./palette";

export type LaneId = "design" | "build" | "lead" | "teach";
export type YearMonth = readonly [year: number, month: number];

export type Job = {
  id: string;
  /** The name under the chart. */
  short: string;
  from: YearMonth;
  /** null while the job is still held. */
  to: YearMonth | null;
  dates: string;
  /** What the job was, in plain words. */
  role: string;
  /** The official title. */
  title: string;
  employer: string;
  /** `from` is for work that started partway through; `side` for a smaller or side part of the job. */
  lanes: Partial<Record<LaneId, { from?: YearMonth; side?: boolean }>>;
  lines: string[];
  /** Which of the three rows of names it sits on, on a wide screen. */
  row: 0 | 1 | 2;
};

export const LANES: { id: LaneId; name: string; hue: Hue }[] = [
  { id: "design", name: "Design", hue: "red" },
  { id: "build", name: "Build", hue: "yellow" },
  { id: "lead", name: "Lead", hue: "blue" },
  { id: "teach", name: "Teach", hue: "green" },
];

export const JOBS: Job[] = [
  {
    id: "indiana-ag",
    short: "Indiana AG",
    from: [2009, 1],
    to: [2011, 1],
    dates: "2009 – 2011",
    role: "Graphic designer, starting to code",
    title: "Graphic Designer",
    employer: "Office of the Indiana Attorney General",
    lanes: { design: {}, build: { from: [2010, 5], side: true } },
    lines: [
      "Started as an internship towards the end of my bachelor's degree.",
      "Graphic, print, and some web design.",
      "Started teaching myself to code on the side.",
    ],
    row: 0,
  },
  {
    id: "galvin",
    short: "Galvin · Parse3 · Allegient",
    from: [2011, 1],
    to: [2014, 8],
    dates: "2011 – 2014",
    role: "UI developer and engineer",
    title: "UI Developer; UI Engineer",
    employer: "Galvin Technologies, Parse3, freelance",
    lanes: { design: {}, build: {} },
    lines: [
      "First coding job: UI Developer at Galvin Technologies, about a year.",
      "UI Engineer at Parse3.",
      "Freelance design work here and there.",
    ],
    row: 2,
  },
  {
    id: "iupui",
    short: "IUPUI",
    from: [2014, 8],
    to: [2016, 5],
    dates: "2014 – 2016",
    role: "Teaching web design and development",
    title: "Graduate Teaching Assistant",
    employer: "IUPUI",
    lanes: { teach: {} },
    lines: [
      "Started graduate school.",
      "Taught web development and design courses.",
    ],
    row: 0,
  },
  {
    id: "proofpoint",
    short: "Proofpoint",
    from: [2015, 2],
    to: [2016, 7],
    dates: "2015 – 2016",
    role: "Designer and front-end engineer",
    title: "Frontend Engineer",
    employer: "Proofpoint (joined as Emerging Threats)",
    lanes: { design: {}, build: {} },
    lines: [
      "First design and front-end hire, doing both jobs.",
      "Built the components and design framework.",
      "Designed data visualizations.",
      "Emerging Threats (Startup) was acquired by Proofpoint.",
    ],
    row: 1,
  },
  {
    id: "sparkmeter",
    short: "SparkMeter",
    from: [2016, 11],
    to: [2017, 11],
    dates: "2016 – 2017",
    role: "Designer and front-end engineer",
    title: "Software Engineer (Frontend)",
    employer: "SparkMeter",
    lanes: { design: {}, build: {} },
    lines: [
      "Designed and built admin pages and dashboards that showed product data during fundraising.",
    ],
    row: 2,
  },
  {
    id: "medallia",
    short: "Medallia",
    from: [2018, 6],
    to: [2022, 6],
    dates: "2018 – 2022",
    role: "Design engineer",
    title: "Design Engineer",
    employer: "Medallia",
    lanes: { design: {}, build: {}, teach: { from: [2020, 6] } },
    lines: [
      "Built 14 components and refactored 20+ in the design system.",
      "Started the company's first accessibility UX initiative.",
      "Wrote Figma plugins and shipped applications end to end.",
      "Taught designers inclusive design.",
    ],
    row: 0,
  },
  {
    id: "seismic",
    short: "Seismic",
    from: [2023, 1],
    to: [2024, 6],
    dates: "2023 – 2024",
    role: "Product design and design engineer",
    title: "Senior Technical Program Manager",
    employer: "Seismic",
    lanes: { design: {}, build: { side: true }, lead: {}, teach: {} },
    lines: [
      "Prototyped various inclusive navigation interfaces.",
      "Taught designers inclusive design.",
    ],
    row: 1,
  },
  {
    id: "t-mobile",
    short: "T-Mobile",
    from: [2024, 11],
    to: [2026, 4],
    dates: "2024 – 2026",
    role: "Lead design engineer",
    title: "Senior Technical Product Manager",
    employer: "T-Mobile (contract)",
    lanes: { design: {}, build: {}, lead: {}, teach: {} },
    lines: [
      "One of the lead design engineers on the MagentaA11y v2 rebuild.",
      "Built Figma MCP servers for design team.",
      "Led AI design workshops.",
    ],
    row: 0,
  },
  {
    id: "pluralsight",
    short: "Pluralsight",
    from: [2026, 4],
    to: null,
    dates: "2026 – now",
    role: "Design engineer building AI tools",
    title: "Senior Creative Technologist",
    employer: "Pluralsight",
    lanes: { design: {}, build: {}, lead: {} },
    lines: [
      "Designed and built an AI video review tool alone, cutting feedback from 6 days to 2.",
      "Built a component configuration tool used by 3 engineering teams.",
      "Set technical direction for instructor-facing AI tools.",
      "Built AI tooling for the Pando design system."
    ],
    row: 1,
  },
];

export const EDUCATION = [
  {
    degree: "M.S. Artificial Intelligence",
    school: "Purdue University",
    date: "Dec 2026",
  },
  {
    degree: "M.S. Human-Computer Interaction",
    school: "Indiana University",
    date: "May 2017",
  },
  {
    degree: "B.S. Media Arts & Sciences",
    school: "Indiana University",
    date: "Dec 2011",
  },
];

/** The timeline runs from the start of the first year to the start of the second. */
export const YEARS = { from: 2009, to: 2027 } as const;

/** How far along the timeline a date falls, in percent. null is now: the far end. */
export function at(date: YearMonth | null): number {
  if (!date) return 100;
  const [year, month] = date;
  return (
    ((year + (month - 1) / 12 - YEARS.from) / (YEARS.to - YEARS.from)) * 100
  );
}

/** The bars in one lane, oldest first. */
export function segments(lane: LaneId) {
  return JOBS.flatMap((job) => {
    const work = job.lanes[lane];
    if (!work) return [];
    const left = at(work.from ?? job.from);
    return [{ job, left, width: at(job.to) - left, side: work.side ?? false }];
  });
}
