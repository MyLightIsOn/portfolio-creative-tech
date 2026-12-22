"use client";

import { useCallback, useEffect, useRef } from "react";
import { contributionCount, formatDay } from "@/lib/format";
import { HUES } from "@/lib/palette";
import type { Skyline } from "@/lib/skyline";
import { REBUILD } from "./BuildIt";

const WEEK = 7 * 86_400;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Room under the baseline for the year labels. */
const AXIS = 24;
/** Every block starts falling at a random moment inside this window. */
const BUILD_MS = 2600;
const DROP_MS = 240;
const DROP_PX = 56;
/** A block falls and lands in one of the theme colours, then cools to ink in this many steps. */
const FADE_MS = 700;
const FADE_STEPS = 8;
/** Past 2x the extra pixels cost more to fill than they show. */
const MAX_DPR = 2;
const number = new Intl.NumberFormat("en-US");
/** The colour a column takes under the pointer. They go round in order, so neighbours always differ. */
const hoverHue = (col: number) => col % HUES.length;

type Grid = { group: number; cols: number; column: number; per: number; pitch: number; cell: number; totals: number[]; heights: number[]; offsets: number[] };

/**
 * Fits the weeks to the width. Wide screens draw one block a contribution, in columns several
 * blocks across. Phones have no room for that, so there a column is a single stack of scaled blocks.
 */
function layout(data: Skyline, width: number, height: number): Grid {
  const narrow = width < 640;
  const group = Math.max(1, Math.ceil(data.weeks.length / Math.floor(width / (narrow ? 6 : 9))));
  const cols = Math.ceil(data.weeks.length / group);
  const column = width / cols;
  const totals = Array.from({ length: cols }, (_, c) => data.weeks.slice(c * group, (c + 1) * group).reduce((sum, n) => sum + n, 0));
  const busiest = Math.max(1, ...totals);
  let per = 1;
  let pitch = column;
  let cell: number;
  let heights: number[];
  if (narrow) {
    // Whole pixels, and never wide enough to touch the next column, so one column can be redrawn alone.
    cell = column >= 8 ? Math.ceil(column - 2) : Math.max(1, Math.floor(column - 1));
    const unit = busiest / Math.max(4, Math.floor((height - AXIS) / column));
    // Any week with contributions gets at least one block.
    heights = totals.map((n) => (n > 0 ? Math.max(1, Math.round(n / unit)) : 0));
  } else {
    // The biggest block that still lets the busiest week fit, with two pixels between weeks.
    const inner = Math.max(1, Math.floor(column) - 2);
    pitch = Math.max(1, Math.min(inner, 12));
    while (pitch > 1 && Math.ceil(busiest / Math.floor(inner / pitch)) * pitch > height - AXIS) pitch--;
    per = Math.max(1, Math.floor(inner / pitch));
    cell = Math.max(1, pitch - 1);
    heights = totals;
  }
  // Where each column's blocks begin in one flat list of every block.
  const offsets = [0];
  for (const blocks of heights) offsets.push(offsets[offsets.length - 1] + blocks);
  return { group, cols, column, per, pitch, cell, totals, heights, offsets };
}

type Props = { data: Skyline };

/**
 * A year of contributions as a skyline: one column a week, stacked from blocks that drop into place.
 * Hovering a column reads out its week.
 */
export function SkylineCanvas({ data }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);
  // Everything the drawing needs, kept out of React state so a frame never waits on a render.
  const view = useRef({ grid: null as Grid | null, width: 0, height: 0, started: 0, built: false, delays: new Float32Array(0), tints: new Uint8Array(0), landed: new Uint8Array(0), shown: -1, hover: -1, blink: false, colors: { ink: "#000", accent: "#f00", muted: "#666", hues: [] as string[] }, font: "monospace" });
  const frame = useRef(0);

  const label = useCallback(
    (grid: Grid, col: number) => {
      const from = formatDay(data.start + col * grid.group * WEEK);
      return `${grid.group === 1 ? "Week of" : `${grid.group} weeks from`} ${from} · ${contributionCount(grid.totals[col])}`;
    },
    [data],
  );

  /**
   * Adds the blocks that have started to the canvas and returns how many contributions they stand for.
   * With `moving`, only columns with a block still falling or fading are cleared and drawn again.
   */
  const columns = useCallback((ctx: CanvasRenderingContext2D, elapsed: number, moving: boolean) => {
    const v = view.current;
    const { cols, column, per, pitch, cell, totals, heights, offsets } = v.grid!;
    const base = v.height - AXIS;
    // Corners of the blocks, gathered by colour and fade step so the fill style changes only a few times.
    const ink: number[] = [];
    const lit: number[] = [];
    const falling: number[][] = HUES.map(() => []);
    // Each block's colour laid over it once landed, strongest first.
    const warm: number[][][] = Array.from({ length: FADE_STEPS }, () => HUES.map(() => []));
    let count = 0;
    for (let c = 0; c < cols; c++) {
      const height = heights[c];
      const first = offsets[c];
      if (v.landed[c]) count += totals[c];
      if (height === 0 || (moving && v.landed[c])) continue;
      const left = Math.round(c * column);
      if (moving) ctx.clearRect(left, 0, (per - 1) * pitch + cell, base);
      let landed = 1;
      let started = 0;
      for (let r = 0; r < height; r++) {
        const age = elapsed - v.delays[first + r];
        const t = Math.min(1, age / DROP_MS);
        const cooled = Math.max(0, (age - DROP_MS) / FADE_MS);
        if (cooled < 1) landed = 0;
        if (t <= 0) continue;
        started++;
        const fall = (1 - t) ** 3 * DROP_PX;
        const hovered = c === v.hover;
        const blinking = c === cols - 1 && r === height - 1 && v.blink;
        const tint = v.tints[first + r];
        const x = left + (r % per) * pitch;
        const y = Math.round(base - (Math.floor(r / per) + 1) * pitch - fall);
        if (hovered || blinking || t < 1) {
          const group = hovered ? falling[hoverHue(c)] : blinking ? lit : falling[tint];
          group.push(x, y);
          continue;
        }
        ink.push(x, y);
        if (cooled < 1) warm[Math.floor(cooled * FADE_STEPS)][tint].push(x, y);
      }
      if (!v.landed[c]) count += Math.round((totals[c] * started) / height);
      v.landed[c] = landed;
    }
    // One fillRect a block. Safari takes over 100 ms to fill one path holding thousands of them.
    const fill = (corners: number[], color: string) => {
      ctx.fillStyle = color;
      for (let i = 0; i < corners.length; i += 2) ctx.fillRect(corners[i], corners[i + 1], cell, cell);
    };
    fill(ink, v.colors.ink);
    fill(lit, v.colors.accent);
    falling.forEach((corners, hue) => fill(corners, v.colors.hues[hue]));
    warm.forEach((groups, step) => {
      ctx.globalAlpha = 1 - (step + 0.5) / FADE_STEPS;
      groups.forEach((corners, hue) => fill(corners, v.colors.hues[hue]));
    });
    ctx.globalAlpha = 1;
    return count;
  }, []);

  /** The ground, then a label wherever a quarter begins and there is room for one. */
  const axis = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      const v = view.current;
      const { column, group } = v.grid!;
      const base = v.height - AXIS;
      ctx.fillStyle = v.colors.ink;
      ctx.fillRect(0, base, v.width, 2);
      ctx.font = `500 10px ${v.font}`;
      ctx.textBaseline = "top";
      const first = new Date(data.start * 1000);
      let edge = -Infinity;
      for (let date = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 1)); ; date = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1))) {
        const x = Math.round(((date.getTime() / 1000 - data.start) / (WEEK * group)) * column);
        if (x > v.width - 44) break;
        if (date.getUTCMonth() % 3 !== 0 || x < edge + 64) continue;
        edge = x;
        ctx.fillStyle = v.colors.ink;
        ctx.fillRect(x, base, 1, 7);
        ctx.fillStyle = v.colors.muted;
        ctx.fillText(`${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`.toUpperCase(), x + 4, base + 8);
      }
    },
    [data],
  );

  /**
   * Draws everything. While the skyline is going up, `step` redraws only the columns
   * that are still moving and leaves the finished ones and the axis on the canvas.
   */
  const draw = useCallback(
    (now: number, step = false) => {
      const v = view.current;
      const ctx = canvas.current?.getContext("2d");
      if (!ctx || !v.grid) return;
      const dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1);
      const elapsed = v.built ? Infinity : now - v.started;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      let total: number;
      if (step && !v.built) {
        total = columns(ctx, elapsed, true);
      } else {
        ctx.clearRect(0, 0, v.width, v.height);
        total = columns(ctx, elapsed, false);
        axis(ctx);
      }

      if (total !== v.shown && counter.current) {
        v.shown = total;
        counter.current.textContent = number.format(total);
      }
    },
    [columns, axis],
  );

  const tick = useCallback(
    () => {
      // The same clock as every other draw, so a column is never marked landed ahead of time.
      const now = performance.now();
      const v = view.current;
      if (!v.grid || v.built) return;
      if (now - v.started > BUILD_MS + DROP_MS + FADE_MS) {
        v.built = true;
        draw(now);
        return;
      }
      draw(now, true);
      frame.current = requestAnimationFrame(tick);
    },
    [draw],
  );

  /**
   * A new random moment for every block. A column is several thin stacks side by side; times are
   * sorted within each stack, so blocks land on the one below without filling rows left to right.
   */
  const shuffle = useCallback((grid: Grid) => {
    const v = view.current;
    v.delays = new Float32Array(grid.offsets[grid.cols]);
    grid.heights.forEach((height, c) => {
      for (let stack = 0; stack < grid.per; stack++) {
        const times = Float32Array.from({ length: Math.ceil((height - stack) / grid.per) }, () => Math.random() * BUILD_MS).sort();
        times.forEach((time, row) => (v.delays[grid.offsets[c] + row * grid.per + stack] = time));
      }
    });
    v.tints = Uint8Array.from({ length: grid.offsets[grid.cols] }, () => Math.floor(Math.random() * HUES.length));
    v.landed = new Uint8Array(grid.cols);
  }, []);

  const build = useCallback(() => {
    const v = view.current;
    cancelAnimationFrame(frame.current);
    if (v.grid) shuffle(v.grid);
    v.built = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.started = performance.now();
    draw(v.started);
    frame.current = requestAnimationFrame(tick);
  }, [draw, tick, shuffle]);

  useEffect(() => {
    const el = canvas.current!;
    const v = view.current;

    const readColors = () => {
      const style = getComputedStyle(el);
      v.colors = { ink: style.getPropertyValue("--ink").trim(), accent: style.getPropertyValue("--accent").trim(), muted: style.getPropertyValue("--muted").trim(), hues: HUES.map((hue) => style.getPropertyValue(`--hue-${hue}`).trim()) };
      v.font = style.fontFamily;
    };
    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width === 0) return;
      const dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1);
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      v.width = width;
      v.height = height;
      v.grid = layout(data, width, height);
      shuffle(v.grid);
      v.shown = -1;
      draw(performance.now());
    };

    readColors();
    resize();
    build();

    const sized = new ResizeObserver(resize);
    sized.observe(el);
    // The palette is a set of custom properties on <html>; redraw when the theme changes.
    const themed = new MutationObserver(() => {
      readColors();
      draw(performance.now());
    });
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    // The newest block blinks once the skyline is standing.
    const blink = setInterval(() => {
      if (!v.built || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      v.blink = !v.blink;
      draw(performance.now());
    }, 600);

    return () => {
      cancelAnimationFrame(frame.current);
      sized.disconnect();
      themed.disconnect();
      clearInterval(blink);
    };
  }, [data, draw, build, shuffle]);

  const hover = (col: number) => {
    const v = view.current;
    if (!v.grid || col === v.hover) return;
    v.hover = col;
    if (readout.current) {
      readout.current.textContent = col < 0 ? "" : label(v.grid, col);
      // The square beside the words takes the column's colour.
      if (col < 0) delete readout.current.dataset.hue;
      else readout.current.dataset.hue = HUES[hoverHue(col)];
    }
    draw(performance.now());
  };

  return (
    <div className="skyline">
      <div className="skyline-head">
        <p className="count">
          <span ref={counter}>{data.total.toLocaleString("en-US")}</span> contributions <small>in the last year</small>
        </p>
        <p className="readout" ref={readout} aria-hidden="true" />
        <button
          type="button"
          className="rebuild"
          onClick={() => {
            build();
            window.dispatchEvent(new Event(REBUILD));
          }}
        >
          <span className="word">Rebuild</span> <span aria-hidden="true">↻</span>
        </button>
      </div>
      <canvas
        ref={canvas}
        role="img"
        aria-label={`A skyline of ${contributionCount(data.total)} in the last year, one column for each week. Taller columns are busier weeks.`}
        onPointerMove={(e) => {
          const v = view.current;
          if (!v.grid) return;
          const col = Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left) / v.grid.column);
          hover(Math.max(0, Math.min(v.grid.cols - 1, col)));
        }}
        onPointerLeave={() => hover(-1)}
      />
    </div>
  );
}
