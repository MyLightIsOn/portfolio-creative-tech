"use client";

import { HUES } from "@/lib/palette";
import { useRebuilds } from "./BuildIt";

/** Each letter starts this long after the one before it. */
const STAGGER_MS = 80;

/**
 * A word traced by a pen in the theme colours, then filled with ink. The SVG holds the one real copy
 * of the word; the solid lettering left at the end is drawn by CSS from data-word.
 */
export function DesignIt({ children }: { children: string }) {
  const builds = useRebuilds();

  return (
    // A new key starts the CSS animations over.
    <span key={builds} className={builds > 0 ? "draw again" : "draw"} data-word={children}>
      <svg>
        {/* The baseline of a line set as tight as the headline. */}
        <text y="0.764em">
          {[...children].map((letter, i) => (
            <tspan key={i} style={{ "--tint": `var(--hue-${HUES[i % HUES.length]})`, "--delay": `${i * STAGGER_MS}ms` } as React.CSSProperties}>
              {letter}
            </tspan>
          ))}
        </text>
      </svg>
    </span>
  );
}
