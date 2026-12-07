import type { Dataset } from "./types";

export type Star = { x: number; y: number; z: number; t: number; repo: number; time: number };

const TURNS = 1.35;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let v = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rng: () => number): number {
  return Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
}

/** Stars in the same order as data.commits. The galaxy radius is about 100. */
export function layoutStars(data: Dataset, timeZone = "America/Los_Angeles"): Star[] {
  if (data.commits.length === 0) return [];
  const format = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const dayNumber = (seconds: number) => Date.parse(format.format(seconds * 1000)) / 86_400_000;

  const days = data.commits.map(([, time]) => dayNumber(time));
  // Radius and lighting order follow how many commits came before each day,
  // so every day's stars share one place and long breaks take no room.
  const before: number[] = [];
  days.forEach((day, i) => before.push(i > 0 && day === days[i - 1] ? before[i - 1] : i));
  const span = Math.max(1, before[before.length - 1]);

  const repeats = new Map<string, number>();
  return data.commits.map(([repo, time], i) => {
    const { owner, name } = data.repos[repo];
    // Rebases can stamp many commits with one second; number them so none hide another.
    const key = `${owner}/${name}:${time}`;
    const repeat = repeats.get(key) ?? 0;
    repeats.set(key, repeat + 1);
    const rng = mulberry32(hash(repeat ? `${key}:${repeat}` : key));
    const t = before[i] / span;
    const r = 6 + 94 * Math.pow(t, 0.65);
    // Two arms; the arm depends on the day so a day's stars stay together.
    const angle = (days[i] % 2) * Math.PI + t * TURNS * 2 * Math.PI;
    const spread = 2 + 0.075 * r;
    return {
      x: r * Math.cos(angle) + gaussian(rng) * spread,
      y: r * Math.sin(angle) + gaussian(rng) * spread,
      z: gaussian(rng) * 3,
      t,
      repo,
      time,
    };
  });
}

/** When the newest star visible at intro progress p was committed. */
export function timeAt(stars: Star[], p: number): number {
  let low = 0;
  let high = stars.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (stars[middle].t <= p) low = middle;
    else high = middle - 1;
  }
  return stars[low].time;
}
