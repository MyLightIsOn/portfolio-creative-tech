"use client";

import { useEffect, useState } from "react";
import { HUES } from "@/lib/palette";

/** Sent by the skyline's Rebuild button, so the headline builds again with it. */
export const REBUILD = "rebuild";

const COLS = 24;
const ROWS = 7;
/** The bottom row starts first; each row above waits this much longer, give or take the jitter. */
const ROW_MS = 150;
const JITTER_MS = 300;

/** A number from 0 to 1 that looks random but is the same on the server and in the browser. */
const noise = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;

const blocks = Array.from({ length: COLS * ROWS }, (_, i) => ({
  hue: HUES[Math.floor(noise(i + 1) * HUES.length)],
  delay: Math.round((ROWS - 1 - Math.floor(i / COLS)) * ROW_MS + noise(i + 500) * JITTER_MS),
}));

/** Marks the squares touching the one under the pointer, or none, so they can light faintly. */
function lightAround(grid: HTMLElement, square?: EventTarget) {
  const at = square ? Array.prototype.indexOf.call(grid.children, square) : -1;
  Array.from(grid.children, (child, i) => {
    const across = Math.abs((i % COLS) - (at % COLS));
    const down = Math.abs(Math.floor(i / COLS) - Math.floor(at / COLS));
    child.toggleAttribute("data-near", at >= 0 && i !== at && across <= 1 && down <= 1);
  });
}

/** How many times Rebuild has been pressed. Keying on it replays an animation. */
export function useRebuilds() {
  const [builds, setBuilds] = useState(0);

  useEffect(() => {
    const again = () => setBuilds((n) => n + 1);
    window.addEventListener(REBUILD, again);
    return () => window.removeEventListener(REBUILD, again);
  }, []);

  return builds;
}

/**
 * A block stacked from small squares, each falling in a theme colour and cooling to ink. Then the words drop onto it.
 * Afterwards the square under the pointer shows its colour again, its neighbours faintly, and they fade as the pointer moves on.
 */
export function BuildIt({ children }: { children: string }) {
  const builds = useRebuilds();

  return (
    // A new key starts the CSS animations over.
    <em key={builds} className={builds > 0 ? "build again" : "build"}>
      <span className="words">{children}</span>
      <span className="blocks" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }} aria-hidden="true">
        {blocks.map((block, i) => (
          <i key={i} style={{ "--tint": `var(--hue-${block.hue})`, "--delay": `${block.delay}ms` } as React.CSSProperties} />
        ))}
      </span>
      <span
        className="glow"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        aria-hidden="true"
        onPointerOver={(e) => e.pointerType === "mouse" && lightAround(e.currentTarget, e.target)}
        onPointerLeave={(e) => lightAround(e.currentTarget)}
      >
        {blocks.map((block, i) => (
          <i key={i} style={{ "--tint": `var(--hue-${block.hue})` } as React.CSSProperties} />
        ))}
      </span>
    </em>
  );
}
