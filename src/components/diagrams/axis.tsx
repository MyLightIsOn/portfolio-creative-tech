import type { ComponentProps } from "react";
import { GroupedBars } from "../charts/GroupedBars";
import { Chain } from "./chain";

/** The Axis process as the case study describes it: each step is the input to the next. */
export function AxisChain() {
  const steps: ComponentProps<typeof Chain>["steps"] = [
    { name: "Interviews", holds: "Four program managers and two consultants, plus my own time in the role", tag: "Mine", tone: "mine", link: "become" },
    { name: "Journey maps", holds: "Two audiences, nine stages each, friction scored per stage", tag: "Mine", tone: "mine", link: "become" },
    { name: "Story inventory", holds: "More than 220 stories, one row per thing a person does", tag: "Mine", tone: "mine", link: "narrowed to" },
    { name: "The wedge", holds: "49 stories: log as you test, get a report you can defend", tag: "Mine", tone: "mine", link: "built one at a time" },
    { name: "Design, code, review", holds: "A short design, code and tests, then use it like a customer", tag: "Code by AI", tone: "ai", link: "once it passes" },
    { name: "How to use", holds: "Plain steps for doing the task in the interface", tag: "Mine", tone: "mine", link: "read by" },
    { name: "Help section and in-app AI", holds: "The same steps serve the person and the assistant", tag: "Planned", tone: "planned" },
  ];
  const legend: ComponentProps<typeof Chain>["legend"] = [
    { tone: "mine", label: "Authored by me" },
    { tone: "ai", label: "Produced by AI" },
    { tone: "planned", label: "Planned" },
  ];
  return <Chain title="Trusting the Process" legend={legend} steps={steps} />;
}

/** Mean seconds to log an issue in the A11y Logger study. */
export function LoggerTiming() {
  return (
    <GroupedBars
      title="Mean seconds to log an issue"
      unit="s"
      series={[
        { key: "logger", name: "A11y Logger", color: "var(--accent)" },
        { key: "current", name: "Current tool", color: "var(--ink)" },
      ]}
      data={[
        { name: "Easy", logger: 58, current: 55 },
        { name: "Medium", logger: 195, current: 256 },
        { name: "Hard", logger: 312, current: 408 },
        { name: "All issues", logger: 163, current: 206 },
      ]}
    />
  );
}
