type Tone = "mine" | "ai" | "planned" | "travels" | "partial";

type Props = {
  eyebrow?: string;
  title: string;
  legend: { tone: Tone; label: string }[];
  steps: { name: string; holds: string; tag: string; tone: Tone; link?: string }[];
};

/** A numbered chain of steps, each the input to the next. */
export function Chain({ eyebrow = "Method", title, legend, steps }: Props) {
  return (
    <div className="dg dg-chain">
      <p className="eyebrow">{eyebrow}</p>
      <p className="title">{title}</p>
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
