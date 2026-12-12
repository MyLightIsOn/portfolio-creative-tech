/** The Axis process as the case study describes it: each step is the input to the next. */
export function AxisChain() {
  const steps = [
    { name: "Interviews", holds: "Four program managers and two consultants, plus my own time in the role", verdict: "Mine", tone: "cool", link: "become" },
    { name: "Journey maps", holds: "Two audiences, nine stages each, friction scored per stage", verdict: "Mine", tone: "cool", link: "become" },
    { name: "Story inventory", holds: "More than 220 stories, one row per thing a person does", verdict: "Mine", tone: "cool", link: "narrowed to" },
    { name: "The wedge", holds: "49 stories: log as you test, get a report you can defend", verdict: "Mine", tone: "cool", link: "built one at a time" },
    { name: "Design, code, review", holds: "A short design, code and tests, then use it like a customer", verdict: "Code by AI", tone: "warm", link: "once it passes" },
    { name: "How to use", holds: "Plain steps for doing the task in the interface", verdict: "Mine", tone: "cool", link: "read by" },
    { name: "Help section and in-app AI", holds: "The same steps serve the person and the assistant", verdict: "Planned", tone: "gold" },
  ];
  return (
    <div className="dg dg-layers">
      <p className="dg-over">From a conversation to instructions an AI can follow</p>
      <ol>
        {steps.map((step) => (
          <li key={step.name} className={step.tone}>
            <div className="layer">
              <h3>{step.name}</h3>
              <p>{step.holds}</p>
              <span className={`tag ${step.tone}`}>{step.verdict}</span>
            </div>
            {step.link && (
              <p className="link">
                {step.link} <span aria-hidden="true">↓</span>
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
