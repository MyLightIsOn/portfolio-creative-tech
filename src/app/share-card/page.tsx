import { notFound } from "next/navigation";
import { getContributions } from "@/lib/cached";
import { darkPalette, HUES, hues } from "@/lib/palette";
import { sampleContributions } from "@/lib/sample";
import { site } from "@/lib/site";
import { buildSkyline } from "@/lib/skyline";
import "./share-card.css";

/**
 * The artwork for the site's share picture, at 1200 by 630. It only exists in development: run
 * `npm run dev`, screenshot /share-card at that size and save it as src/app/opengraph-image.png.
 */
export default async function ShareCard() {
  if (process.env.NODE_ENV === "production") notFound();

  const { weeks } = buildSkyline((await getContributions()) ?? sampleContributions())!;
  const year = weeks.slice(-52);
  const busiest = Math.max(...year);
  const colour = (n: number) => hues[HUES[n % HUES.length]].dark.accent;
  /** A number from 0 to 1 that looks random but is the same every time the picture is taken. */
  const noise = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;

  // The block behind "build it": solid at the foot, still in colour toward the top, a few squares yet to land.
  const cols = 24;
  const rows = 7;
  const squares = Array.from({ length: cols * rows }, (_, i) => {
    const row = Math.floor(i / cols);
    const unsettled = [1, 0.6, 0.12][row] ?? 0;
    return noise(i + 7) < unsettled ? colour(Math.floor(noise(i + 90) * 4)) : darkPalette.ink;
  });
  // Kept right of the first line's words, in column and row units.
  const falling = [
    [15, -1.6], [17.5, -3.6], [19.5, -1.4], [21, -4.6], [22.8, -2.4], [25, -0.6], [24.4, 1.6],
  ];

  return (
    <main className="card">
      <header>
        <p className="who">{site.name}</p>
        <p className="role">{site.role}</p>
      </header>

      <h1>
        <span className="row">
          I{" "}
          <span className="pen">
            design
            <svg aria-hidden="true">
              <text y="0.764em">
                {[..."design"].map((letter, i) => (
                  <tspan key={i} style={{ stroke: colour(i) }}>
                    {letter}
                  </tspan>
                ))}
              </text>
            </svg>
          </span>{" "}
          it.
        </span>
        <span className="row">
          Then I{" "}
          <span className="built">
            <span className="words">build it.</span>
            <span className="squares" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-hidden="true">
              {squares.map((background, i) => (
                <i key={i} style={{ background }} />
              ))}
            </span>
            {falling.map(([x, y], i) => (
              <b key={i} style={{ left: `${(x / cols) * 100}%`, top: `${(y / rows) * 100}%`, background: colour(i) }} />
            ))}
          </span>
        </span>
      </h1>

      <div className="weeks" aria-hidden="true">
        {year.map((count, week) => {
          const blocks = count === 0 ? 0 : Math.max(1, Math.round((count / busiest) * 7));
          return (
            <div key={week}>
              {Array.from({ length: blocks }, (_, b) => (
                <i key={b} style={{ background: b === blocks - 1 ? colour(Math.floor(noise(week) * 4)) : darkPalette.ink }} />
              ))}
            </div>
          );
        })}
      </div>
    </main>
  );
}
