/** WebAIM Million 2025, rounded to whole pages out of a hundred. */
export function DsBaseline() {
  const errors = ["Low contrast text", "Missing alt text", "Empty links", "Missing form labels", "Missing document language", "Empty buttons"];
  return (
    <div className="dg dg-waffle wide">
      <p className="dg-over">Top one million home pages, 2025, shown as one hundred</p>
      <div className="cells" role="img" aria-label="One hundred squares. 95 are filled, for home pages with detectable accessibility failures. 5 are outlined, for pages without.">
        {Array.from({ length: 100 }, (_, i) => (
          <i key={i} className={i < 95 ? "hit" : undefined} />
        ))}
      </div>
      <dl>
        <div>
          <dt>94.8%</dt>
          <dd>had detectable accessibility failures</dd>
        </div>
        <div>
          <dt>6</dt>
          <dd>errors lead the list, the same six every year</dd>
        </div>
      </dl>
      <ul className="chips" aria-label="The six most common errors">
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    </div>
  );
}

/** Stephanidis et al. (2001): the four levels, and how far design system tokens reach into them. */
export function DsLevels() {
  const levels = [
    { name: "Semantic", holds: "What the interface is communicating and doing", reach: "Not addressed", state: "empty" },
    { name: "Syntactic", holds: "How a person sequences through a task", reach: "Not addressed", state: "empty" },
    { name: "Constructional", holds: "Component variants and state classes", reach: "Reached sometimes", state: "gold partial" },
    { name: "Physical", holds: "Contrast, type scale, spacing", reach: "Where tokens live", state: "gold" },
  ];
  return (
    <div className="dg dg-layers">
      <p className="dg-over">How far design system tokens reach</p>
      <ol>
        {levels.map((level) => (
          <li key={level.name}>
            <div className={`layer ${level.state}`}>
              <h3>{level.name}</h3>
              <p>{level.holds}</p>
              <span className={`tag ${level.state === "empty" ? "warm" : "gold"}`}>{level.reach}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The self-reinforcing cycle described by Guriță and Vatavu (2025). */
export function DsLoop() {
  const steps = [
    { name: "An inaccessible web", note: "97.5% of existing web code fails basic accessibility standards." },
    { name: "Becomes training data", note: "A model learns inaccessibility as the default pattern." },
    { name: "Becomes generated code", note: "The same familiar violations, replicated at speed." },
  ];
  return (
    <div className="dg dg-loop">
      <ol>
        {steps.map((step) => (
          <li key={step.name}>
            <h3>{step.name}</h3>
            <p>{step.note}</p>
          </li>
        ))}
      </ol>
      <p className="return">
        <span>which ships, and becomes more of the web</span>
      </p>
      <p className="exit">
        <span className="tag gold">Untested way out</span> Give the model a behavior-first specification as its input.
      </p>
    </div>
  );
}

/** Guriță and Vatavu (2025): share of generated interfaces implementing each property, by prompt. */
export function DsSpecification() {
  const rows = [
    { name: "Landmark roles", kind: "Interaction", from: 11, to: 94 },
    { name: "Keyboard access", kind: "Interaction", from: 48, to: 94 },
    { name: "Focus indicators", kind: "Interaction", from: 56, to: 98 },
    { name: "Contrast", kind: "Visual", from: 92, to: 94, apart: true },
  ];
  return (
    <div className="dg dg-bars dg-shift">
      <p className="dg-over">Implementation rate, by the prompt the model was given</p>
      <ol>
        {rows.map((row) => (
          <li key={row.name} className={row.apart ? "apart-row" : undefined}>
            <div className="what">
              <strong>{row.name}</strong>
              <span>{row.kind} property</span>
            </div>
            <div className="track" aria-hidden="true">
              <i style={{ left: `${row.from}%`, width: `${row.to - row.from}%` }} />
              <b className="from" style={{ left: `${row.from}%` }} />
              <b className="to" style={{ left: `${row.to}%` }} />
            </div>
            <div className="score">
              {row.from}% <span aria-hidden="true">→</span>
              <span className="sr">to</span> {row.to}%
            </div>
          </li>
        ))}
      </ol>
      <ul className="dg-legend dots">
        <li className="from">Prompt says nothing about accessibility</li>
        <li className="to">Prompt spells out interaction requirements</li>
      </ul>
    </div>
  );
}

/** Yoon et al. (2025): inaccessibility rates, and what alignment left behind. */
export function DsCeiling() {
  const models = [
    { name: "Claude Sonnet 4", note: "Large general model", rate: 0.29 },
    { name: "GPT-4.1", note: "Large general model", rate: 0.27 },
    { name: "A11YN", note: "Fine-tuned with a WCAG-based reward", rate: 0.15, marked: true },
  ];
  const counts = [
    { name: "Landmark", from: 894, to: 143 },
    { name: "Color contrast", from: 702, to: 418 },
    { name: "Serious", from: 978, to: 481 },
    { name: "Critical", from: 40, to: 24 },
  ];
  return (
    <div className="dg dg-bars">
      <p className="dg-over">Inaccessibility rate. Lower is better.</p>
      <ol>
        {models.map((model) => (
          <li key={model.name} className={model.marked ? "marked" : undefined}>
            <div className="what">
              <strong>{model.name}</strong>
              <span>{model.note}</span>
            </div>
            <div className="track" aria-hidden="true">
              <i style={{ width: `${(model.rate / 0.3) * 100}%` }} />
            </div>
            <div className="score">{model.rate.toFixed(2)}</div>
          </li>
        ))}
      </ol>
      <p className="dg-over sub">Violations, base model to A11YN</p>
      <dl className="dg-stats">
        {counts.map((count) => (
          <div key={count.name}>
            <dt>{count.name}</dt>
            <dd>
              {count.from} <span aria-hidden="true">→</span>
              <span className="sr">to</span> <b>{count.to}</b>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** What an Axe-core reward can and cannot measure, in the article's own examples. */
export function DsMeasurable() {
  return (
    <div className="dg dg-split">
      <div className="pair">
        <section>
          <header>
            <h3>What the reward can see</h3>
            <span className="tag cool">Automated</span>
          </header>
          <p className="gist">Whether something is present, and whether it clears a threshold.</p>
          <ul className="plain">
            <li>A missing landmark</li>
            <li>A weak contrast ratio</li>
            <li>Absent alt text</li>
            <li>An empty button</li>
          </ul>
        </section>
        <section>
          <header>
            <h3>What it cannot</h3>
            <span className="tag warm">Needs a person</span>
          </header>
          <p className="gist">Whether the interaction works for the person using it.</p>
          <ul className="plain">
            <li>Is drag-and-drop operable with switch access?</li>
            <li>Does a time limit leave enough time to respond?</li>
            <li>Does a complex widget make sense through a screen reader?</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
