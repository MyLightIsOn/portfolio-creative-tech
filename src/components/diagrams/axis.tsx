import { GroupedBars } from "../charts/GroupedBars";

/** The Axis process as the case study describes it: each step is the input to the next. */
export function AxisChain() {
  const steps = [
    { name: "Interviews", holds: "Four program managers and two consultants, plus my own time in the role", tag: "Mine", tone: "mine", link: "become" },
    { name: "Journey maps", holds: "Two audiences, nine stages each, friction scored per stage", tag: "Mine", tone: "mine", link: "become" },
    { name: "Story inventory", holds: "More than 220 stories, one row per thing a person does", tag: "Mine", tone: "mine", link: "narrowed to" },
    { name: "The wedge", holds: "49 stories: log as you test, get a report you can defend", tag: "Mine", tone: "mine", link: "built one at a time" },
    { name: "Design, code, review", holds: "A short design, code and tests, then use it like a customer", tag: "Code by AI", tone: "ai", link: "once it passes" },
    { name: "How to use", holds: "Plain steps for doing the task in the interface", tag: "Mine", tone: "mine", link: "read by" },
    { name: "Help section and in-app AI", holds: "The same steps serve the person and the assistant", tag: "Planned", tone: "planned" },
  ];
  const legend = [
    { tone: "mine", label: "Authored by me" },
    { tone: "ai", label: "Produced by AI" },
    { tone: "planned", label: "Planned" },
  ];
  return (
    <div className="dg dg-chain">
      <p className="eyebrow">Method</p>
      <p className="title">From a conversation to instructions an AI can follow</p>
      <ul className="legend">
        {legend.map((item) => (
          <li key={item.tone} className={item.tone}>
            {item.label}
          </li>
        ))}
      </ul>
      <ol>
        {steps.map((step, i) => (
          <li key={step.name} className={step.tone}>
            <div className="marker" aria-hidden="true">
              <span className="num">{i + 1}</span>
              {step.link && <span className="spine" />}
            </div>
            <div>
              <div className="box">
                <div className="top">
                  <h3>{step.name}</h3>
                  <span className="tag">{step.tag}</span>
                </div>
                <p>{step.holds}</p>
              </div>
              {step.link && (
                <p className="link">
                  <span aria-hidden="true">↓</span> {step.link}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Mean seconds to log an issue in the A11y Logger study. */
export function LoggerTiming() {
  return (
    <GroupedBars
      title="Mean seconds to log an issue"
      unit="s"
      series={[
        { key: "logger", name: "A11y Logger", color: "#8fb8ff" },
        { key: "current", name: "Current tool", color: "#6b7595" },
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
