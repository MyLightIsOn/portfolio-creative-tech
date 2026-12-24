"use client";

import { type CSSProperties, useState } from "react";
import { flushSync } from "react-dom";
import { at, type Job, JOBS, LANES, period, segments, YEARS } from "@/lib/resume";

/** Custom properties for the stylesheet, which lays the chart out across or up the page. */
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** The job's start and length along the timeline. */
const span = (job: Job) => ({ "--from": `${at(job.from)}%`, "--size": `${at(job.drawnTo ?? job.to) - at(job.from)}%` });

const marks = Array.from({ length: (YEARS.to - YEARS.from) / 3 }, (_, i) => YEARS.from + i * 3);

/** Scrolls only as far as it has to, so nothing moves when the details are already on screen. */
export function revealJob(id: string, doc: Document = document) {
  doc.getElementById(`job-${id}`)?.scrollIntoView({ block: "nearest" });
}

/** Four lanes of work over time, and the job picked from them. */
export function ResumeTimeline() {
  const [picked, setPicked] = useState(JOBS[JOBS.length - 1].id);
  const pick = (id: string) => {
    // The panel has to be showing before it can be scrolled to.
    flushSync(() => setPicked(id));
    revealJob(id);
  };

  return (
    <>
      <section className="r-chart" aria-label="Timeline">
        <ul className="r-lanes" aria-hidden="true">
          {LANES.map((lane) => (
            <li key={lane.id}>{lane.name}</li>
          ))}
        </ul>
        <div className="r-plot">
          {LANES.map((lane, i) =>
            segments(lane.id).map(({ job, left, width, side }) => (
              // For the pointer only: the names below are the controls.
              <div
                key={`${lane.id}-${job.id}`}
                className={side ? "r-bar side" : "r-bar"}
                data-hue={lane.hue}
                style={vars({ "--lane": i, "--from": `${left}%`, "--size": `${width}%` })}
                aria-hidden="true"
                onClick={() => pick(job.id)}
              />
            )),
          )}
          <div className="r-mark" style={vars(span(JOBS.find((job) => job.id === picked)!))} aria-hidden="true" />
          {JOBS.map((job) => (
            <button
              key={job.id}
              type="button"
              className={job.end ? "r-name end" : "r-name"}
              data-job={job.id}
              style={vars({ ...span(job), "--row": job.row, "--mid": `${(at(job.from) + at(job.to)) / 2}%` })}
              onClick={() => pick(job.id)}
              aria-pressed={job.id === picked}
            >
              {job.short}
              <span className="r-when">{period(job)}</span>
            </button>
          ))}
          {marks.map((year) => (
            <span key={year} className="r-year" style={vars({ "--from": `${at([year, 1])}%` })} aria-hidden="true">
              {year}
            </span>
          ))}
        </div>
      </section>
      <p className="r-key">Solid: a main part of the job. Striped: a smaller or side part.</p>
      <noscript>
        <style>{".r-job[hidden]{display:grid}"}</style>
      </noscript>
      <div className="r-jobs" aria-live="polite">
        {JOBS.map((job) => (
          <article key={job.id} id={`job-${job.id}`} className="r-job" hidden={job.id !== picked}>
            <div>
              <p className="label">{period(job)}</p>
              <h2>{job.role}</h2>
              <p className="r-title">
                Official title: {job.title}, {job.employer}
              </p>
              <ul className="r-tags">
                {LANES.filter((lane) => job.lanes[lane.id]).map((lane) => (
                  <li key={lane.id} data-hue={lane.hue}>
                    <i className="sq" aria-hidden="true" />
                    {lane.name}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="r-lines">
              {job.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
