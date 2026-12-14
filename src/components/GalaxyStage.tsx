"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatDay, lastCommitLabel, summaryText } from "@/lib/format";
import { layoutStars, timeAt } from "@/lib/layout";
import { pickNearest } from "@/lib/pick";
import { galaxyProjects } from "@/lib/projects";
import type { Dataset } from "@/lib/types";
import { EmailCard } from "./EmailCard";
import { createGalaxyScene, type GalaxyScene } from "./galaxyScene";
import { ProjectNav } from "./ProjectNav";
import { StarCard, type Hover } from "./StarCard";

const INTRO_MS = 4500;
/** The intro plays once per visit, not again after returning from a case study. */
let introSeen = false;

export function GalaxyStage({ data }: { data: Dataset | null }) {
  const router = useRouter();
  const email = usePathname() === "/email";
  const emailNow = useRef(email);
  emailNow.current = email;
  // Arriving at /email from outside opens on the black hole; from within the site it flies there.
  const seenBefore = useRef(introSeen);
  const wasEmail = useRef(false);
  const close = useCallback(() => router.push("/", { scroll: false }), [router]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLParagraphElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const scene = useRef<GalaxyScene | null>(null);
  const skip = useRef<() => void>(() => {});
  const [intro, setIntro] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<Hover | null>(null);
  const [latest, setLatest] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [still, setStill] = useState(false);
  const stars = useMemo(() => (data ? layoutStars(data) : []), [data]);

  useEffect(() => {
    if (!data || stars.length === 0) return setIntro(false);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const element = canvas.current!;
    const useStill = () => {
      scene.current = null;
      setStill(true);
      setIntro(false);
      setHover(null);
    };
    let galaxy: GalaxyScene;
    try {
      galaxy = createGalaxyScene(element, stars, data, galaxyProjects, {
        reducedMotion,
        blackHole: emailNow.current && !seenBefore.current,
      });
    } catch {
      return useStill();
    }
    scene.current = galaxy;
    element.addEventListener("webglcontextlost", useStill);

    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      introSeen = true;
      galaxy.setProgress(1);
      setIntro(false);
    };
    skip.current = finish;

    galaxy.setBlackHole(emailNow.current);
    if (reducedMotion || introSeen || emailNow.current) finish();
    else {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / INTRO_MS);
        galaxy.setProgress(p);
        if (counter.current) counter.current.textContent = formatDay(timeAt(stars, p));
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
        if (p < 1) frame = requestAnimationFrame(step);
        else finish();
      };
      frame = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("webglcontextlost", useStill);
      scene.current = null;
      galaxy.dispose();
    };
  }, [data, stars]);

  useEffect(() => scene.current?.setActiveProject(active), [active]);
  useEffect(() => {
    scene.current?.setBlackHole(email);
    if (email) {
      skip.current();
      setActive(null);
      setHover(null);
    } else if (wasEmail.current) {
      // On a phone the link is inside the menu, which may have closed; the Contact tab takes the focus then.
      const link = document.querySelector<HTMLElement>('.links a[href="/email"]');
      (link?.offsetParent ? link : document.querySelector<HTMLElement>('.tabs [data-for="contact"]'))?.focus();
    }
    wasEmail.current = email;
  }, [email]);
  useEffect(() => scene.current?.setHeld(hover !== null || leaving), [hover, leaving]);

  // "last commit ..." follows the newest star as the galaxy turns.
  useEffect(() => {
    if (intro || !data || stars.length === 0) return;
    const update = () => setLatest(lastCommitLabel(stars[stars.length - 1].time, data.generatedAt, new Date()));
    update();
    const timer = setInterval(update, 60_000);
    let frame = 0;
    const follow = () => {
      const point = scene.current?.screenPosition(stars.length - 1);
      const element = label.current;
      if (point && element) {
        const flip = point.x > window.innerWidth / 2;
        element.style.transform = `translate(${point.x}px, ${point.y}px) translate(${flip ? "calc(-100% - 14px)" : "14px"}, -50%)`;
        element.style.visibility = "visible";
      }
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
    };
  }, [intro, data, stars]);

  function showStarAt(event: React.PointerEvent, reach: number) {
    if (!scene.current || leaving || email) return;
    const positions = scene.current.screenPositions();
    const index = pickNearest(positions, event.clientX, event.clientY, reach);
    setHover(index === null ? null : { index, x: positions[index * 2], y: positions[index * 2 + 1] });
  }

  async function open(id: string) {
    const href = `/work/${id}`;
    const latestStar = stars.findLastIndex((star) => data?.repos[star.repo].project === id);
    if (!scene.current || latestStar < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return router.push(href);
    skip.current();
    setActive(id);
    setHover(null);
    setLeaving(true);
    scene.current.setHeld(true);
    router.prefetch(href);
    await scene.current.flyTo(latestStar);
    router.push(href);
  }

  const hovered = hover && data ? stars[hover.index] : null;

  return (
    <>
      <canvas
        ref={canvas}
        className="galaxy"
        aria-hidden="true"
        onPointerMove={(e) => e.pointerType === "mouse" && showStarAt(e, 10)}
        onPointerDown={(e) => e.pointerType !== "mouse" && (setActive(null), showStarAt(e, 18))}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {still && <img className="still" src="/galaxy.svg" alt="" />}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="still" src="/galaxy.svg" alt="" />
      </noscript>
      {hover && hovered && data && <StarCard repo={data.repos[hovered.repo]} time={hovered.time} x={hover.x} y={hover.y} />}
      {latest && !intro && !leaving && !hover && !email && (
        <p ref={label} className="latest">
          {latest}
        </p>
      )}
      {email && (still || stars.length === 0) && <div className="still-hole" aria-hidden="true" />}
      {email && <EmailCard onClose={close} />}
      <ProjectNav active={active} onActive={setActive} onOpen={open} />
      {data && (
        <details className="about">
          <summary>
            <span>About this galaxy</span>
          </summary>
          <p>{summaryText(data)}</p>
          <p>
            Every star is a commit I made on GitHub. The oldest sit at the center, and newer work spirals out toward the
            edge.
          </p>
          <p>Hover or tap a star to see its project and date.
            <span className="wide-only"> Some entries under Projects have stars of their own: point to one to light them up.</span></p>
          <p>It refreshes from GitHub on its own, so the galaxy grows as I work.</p>
        </details>
      )}
      {!intro && !still && !email && stars.length > 0 && (
        <p className="hint" aria-hidden="true">
          Each star is a commit. Hover one.
        </p>
      )}
      {intro && stars.length > 0 && (
        <>
          <div className="intro">
            <p aria-hidden="true">Getting GitHub Commits</p>
            <div className="progress" aria-hidden="true">
              <span ref={bar} />
            </div>
            <p ref={counter} className="counter" aria-hidden="true" />
          </div>
          <button type="button" className="skip" onClick={() => skip.current()}>
            Skip intro
          </button>
        </>
      )}
      <div className={leaving ? "veil on" : "veil"} aria-hidden="true" />
    </>
  );
}
