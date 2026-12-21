"use client";

import { useState } from "react";
import { ACTIVE, palettes, paletteVars, type PaletteName } from "@/lib/palette";

const names = Object.keys(palettes) as PaletteName[];

/** Development only: cycles through the palettes in `src/lib/palette.ts` without a reload. */
export function PaletteSwitcher() {
  const [name, setName] = useState<PaletteName>(ACTIVE);
  return (
    <button
      type="button"
      className="palette-switch"
      onClick={() => {
        const next = names[(names.indexOf(name) + 1) % names.length];
        for (const [key, value] of Object.entries(paletteVars(palettes[next]))) document.documentElement.style.setProperty(key, value);
        setName(next);
      }}
    >
      Palette: {name}
    </button>
  );
}
