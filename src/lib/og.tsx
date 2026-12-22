import { darkPalette, hues, type Hue } from "./palette";

export const OG_SIZE = { width: 1200, height: 630 };

/** The frame every share picture uses: a ruled sheet with a label on top, a block of the accent, and the owner at the foot. Always dark, like the site by default. */
export function OgSheet({ label, title, foot, hue }: { label: string; title: string; foot: string; hue?: Hue }) {
  const { paper, ink } = darkPalette;
  const { accent } = hue ? hues[hue].dark : darkPalette;
  const rule = `4px solid ${ink}`;
  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: paper, color: ink, border: `12px solid ${ink}` }}>
      <div style={{ display: "flex", alignItems: "center", height: 84, padding: "0 44px", borderBottom: rule, fontSize: 26, letterSpacing: "0.12em" }}>
        <div style={{ width: 22, height: 22, marginRight: 18, background: accent }} />
        {label.toUpperCase()}
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 44px", fontSize: title.length > 60 ? 58 : title.length > 28 ? 76 : 128, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
        {title}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 84, padding: "0 44px", borderTop: rule, fontSize: 26 }}>
        <div>{foot}</div>
        <div style={{ width: 120, height: 22, background: ink }} />
      </div>
    </div>
  );
}
