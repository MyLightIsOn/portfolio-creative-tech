"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { layoutStars } from "@/lib/layout";
import { projects } from "@/lib/projects";
import type { Dataset } from "@/lib/types";
import { createGalaxyScene, type GalaxyScene } from "./galaxyScene";

const INTRO_MS = 4500;
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/Los_Angeles",
});

export function GalaxyStage({ data }: { data: Dataset | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLParagraphElement>(null);
  const skip = useRef<() => void>(() => {});
  const [intro, setIntro] = useState(true);
  const stars = useMemo(() => (data ? layoutStars(data) : []), [data]);

  useEffect(() => {
    if (!data || stars.length === 0) return setIntro(false);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: GalaxyScene;
    try {
      scene = createGalaxyScene(canvas.current!, stars, data, projects, { reducedMotion });
    } catch {
      return setIntro(false);
    }

    const first = stars[0].time;
    const span = stars[stars.length - 1].time - first;
    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      scene.setProgress(1);
      setIntro(false);
    };
    skip.current = finish;

    if (reducedMotion) finish();
    else {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / INTRO_MS);
        scene.setProgress(p);
        if (counter.current) counter.current.textContent = dateFormat.format((first + span * p) * 1000);
        if (p < 1) frame = requestAnimationFrame(step);
        else setIntro(false);
      };
      frame = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(frame);
      scene.dispose();
    };
  }, [data, stars]);

  return (
    <>
      <canvas ref={canvas} className="galaxy" aria-hidden="true" />
      {intro && (
        <>
          <p ref={counter} className="counter" aria-hidden="true" />
          <button type="button" className="skip" onClick={() => skip.current()}>
            Skip intro
          </button>
        </>
      )}
    </>
  );
}
