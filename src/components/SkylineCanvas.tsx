"use client";

import { useCallback, useEffect, useRef } from "react";
import { commitCount, formatDay, lastCommitLabel } from "@/lib/format";
import type { Skyline } from "@/lib/skyline";

const WEEK = 7 * 86_400;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Room under the baseline for the year labels. */
const AXIS = 24;
/** How long the columns take to start, first to last. */
const BUILD_MS = 2600;
const ROW_MS = 16;
const DROP_MS = 240;
const DROP_PX = 56;

type Grid = { group: number; cols: number; pitch: number; cell: number; rows: number; unit: number; totals: number[]; shares: Record<string, number[]>; running: number[] };

/** Fits the weeks to the width: narrow screens put two or more weeks in one column. */
function layout(data: Skyline, width: number, height: number): Grid {
  const minPitch = width < 640 ? 6 : 9;
  const group = Math.max(1, Math.ceil(data.weeks.length / Math.floor(width / minPitch)));
  const cols = Math.ceil(data.weeks.length / group);
  const pitch = width / cols;
  const cell = pitch - (pitch >= 8 ? 2 : 1);
  const rows = Math.max(4, Math.floor((height - AXIS) / pitch));
  const bucket = (weeks: number[]) => Array.from({ length: cols }, (_, c) => weeks.slice(c * group, (c + 1) * group).reduce((sum, n) => sum + n, 0));
  const totals = bucket(data.weeks);
  const unit = Math.max(1, ...totals) / rows;
  let sum = 0;
  const running = totals.map((n) => (sum += n));
  const shares = Object.fromEntries(Object.entries(data.byProject).map(([id, weeks]) => [id, bucket(weeks)]));
  return { group, cols, pitch, cell, rows, unit, totals, shares, running };
}

/** Any week with commits gets at least one block. */
const blocks = (count: number, unit: number) => (count > 0 ? Math.max(1, Math.round(count / unit)) : 0);

type Props = { data: Skyline; highlight: string | null };

/**
 * Recent commits as a skyline: one column a week, stacked from blocks that drop into place.
 * Hovering a column reads out its week; `highlight` picks out one project's share.
 */
export function SkylineCanvas({ data, highlight }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);
  // Everything the drawing needs, kept out of React state so a frame never waits on a render.
  const view = useRef({ grid: null as Grid | null, width: 0, height: 0, started: 0, built: false, hover: -1, blink: false, highlight, colors: { ink: "#000", accent: "#f00", muted: "#666" }, font: "monospace" });
  const frame = useRef(0);

  const label = useCallback(
    (grid: Grid, col: number) => {
      const from = formatDay(data.start + col * grid.group * WEEK);
      return `${grid.group === 1 ? "Week of" : `${grid.group} weeks from`} ${from} · ${commitCount(grid.totals[col])}`;
    },
    [data],
  );

  const draw = useCallback(
    (now: number) => {
      const v = view.current;
      const ctx = canvas.current?.getContext("2d");
      if (!ctx || !v.grid) return;
      const { cols, pitch, cell, unit, totals, shares, running } = v.grid;
      const dpr = window.devicePixelRatio || 1;
      const base = v.height - AXIS;
      const elapsed = v.built ? Infinity : now - v.started;
      const share = v.highlight ? shares[v.highlight] : null;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, v.width, v.height);

      let reached = -1;
      for (let c = 0; c < cols; c++) {
        const begin = (c / cols) * BUILD_MS;
        if (elapsed < begin) break;
        reached = c;
        const height = blocks(totals[c], unit);
        const mine = share ? Math.min(height, blocks(share[c], unit)) : 0;
        const x = Math.round(c * pitch);
        for (let r = 0; r < height; r++) {
          const t = Math.min(1, (elapsed - begin - r * ROW_MS) / DROP_MS);
          if (t <= 0) break;
          const fall = (1 - t) ** 3 * DROP_PX;
          const top = r === height - 1;
          const lit = share ? r < mine : c === v.hover || (c === cols - 1 && top && v.blink);
          ctx.globalAlpha = share && !lit ? 0.14 : 1;
          ctx.fillStyle = lit ? v.colors.accent : v.colors.ink;
          ctx.fillRect(x, Math.round(base - (r + 1) * pitch - fall), Math.ceil(cell), Math.ceil(cell));
        }
      }
      ctx.globalAlpha = 1;

      // The ground, then a label wherever a quarter begins and there is room for one.
      ctx.fillStyle = v.colors.ink;
      ctx.fillRect(0, base, v.width, 2);
      ctx.font = `500 10px ${v.font}`;
      ctx.textBaseline = "top";
      const first = new Date(data.start * 1000);
      let edge = -Infinity;
      for (let date = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 1)); ; date = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1))) {
        const x = Math.round(((date.getTime() / 1000 - data.start) / (WEEK * v.grid.group)) * pitch);
        if (x > v.width - 44) break;
        if (date.getUTCMonth() % 3 !== 0 || x < edge + 64) continue;
        edge = x;
        ctx.fillStyle = v.colors.ink;
        ctx.fillRect(x, base, 1, 7);
        ctx.fillStyle = v.colors.muted;
        ctx.fillText(`${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`.toUpperCase(), x + 4, base + 8);
      }

      if (counter.current) counter.current.textContent = (reached < 0 ? 0 : running[reached]).toLocaleString("en-US");

      if (!v.built) {
        if (elapsed > BUILD_MS + v.grid.rows * ROW_MS + DROP_MS) v.built = true;
        else frame.current = requestAnimationFrame(draw);
      }
    },
    [data],
  );

  const idle = useCallback(() => {
    if (readout.current) readout.current.textContent = lastCommitLabel(data.last, data.generatedAt, new Date()) ?? "Hover a column";
  }, [data]);

  const build = useCallback(() => {
    const v = view.current;
    cancelAnimationFrame(frame.current);
    v.built = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.started = performance.now();
    frame.current = requestAnimationFrame(draw);
  }, [draw]);

  useEffect(() => {
    const el = canvas.current!;
    const v = view.current;

    const readColors = () => {
      const style = getComputedStyle(el);
      v.colors = { ink: style.getPropertyValue("--ink").trim(), accent: style.getPropertyValue("--accent").trim(), muted: style.getPropertyValue("--muted").trim() };
      v.font = style.fontFamily;
    };
    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width === 0) return;
      const dpr = window.devicePixelRatio || 1;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      v.width = width;
      v.height = height;
      v.grid = layout(data, width, height);
      draw(performance.now());
    };

    readColors();
    resize();
    idle();
    build();

    const sized = new ResizeObserver(resize);
    sized.observe(el);
    // The palette is a set of custom properties on <html>; redraw when they change.
    const themed = new MutationObserver(() => {
      readColors();
      draw(performance.now());
    });
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    // The newest block blinks once the skyline is standing.
    const blink = setInterval(() => {
      if (!v.built || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      v.blink = !v.blink;
      draw(performance.now());
    }, 600);

    return () => {
      cancelAnimationFrame(frame.current);
      sized.disconnect();
      themed.disconnect();
      clearInterval(blink);
    };
  }, [data, draw, build, idle]);

  useEffect(() => {
    view.current.highlight = highlight;
    if (view.current.built) draw(performance.now());
  }, [highlight, draw]);

  const hover = (col: number) => {
    const v = view.current;
    if (!v.grid || col === v.hover) return;
    v.hover = col;
    if (col < 0) idle();
    else if (readout.current) readout.current.textContent = label(v.grid, col);
    if (v.built) draw(performance.now());
  };

  const years = Math.round(data.weeks.length / 52);
  const span = years === 1 ? "year" : `${years === 2 ? "two" : years} years`;

  return (
    <div className="skyline">
      <div className="skyline-head">
        <p className="count">
          <span ref={counter}>{data.total.toLocaleString("en-US")}</span> commits
        </p>
        <p className="note">
          The last {span}, stacked by week. {data.allTime.toLocaleString("en-US")} since {data.firstYear}.
        </p>
        <p className="readout" ref={readout} aria-hidden="true" />
        <button type="button" className="rebuild" onClick={build}>
          Rebuild <span aria-hidden="true">↻</span>
        </button>
      </div>
      <canvas
        ref={canvas}
        role="img"
        aria-label={`A skyline of ${commitCount(data.total)} from the last ${span}, one column for each week. Taller columns are busier weeks.`}
        onPointerMove={(e) => {
          const v = view.current;
          if (!v.grid) return;
          const col = Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left) / v.grid.pitch);
          hover(Math.max(0, Math.min(v.grid.cols - 1, col)));
        }}
        onPointerLeave={() => hover(-1)}
      />
    </div>
  );
}
