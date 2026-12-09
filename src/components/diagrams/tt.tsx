/** Polanyi's gap as the article frames it: what a pipeline inherits from the method and what it does not. */
export function TtLayers() {
  const layers = [
    { name: "Expertise", holds: "Context, judgment, pattern recognition", verdict: "Travels only in part", tone: "warm", link: "interprets" },
    { name: "Procedure", holds: "Test IDs, steps, fixed verdicts", verdict: "Travels", tone: "cool", link: "evaluates" },
    { name: "Evidence", holds: "DOM, browser state, interaction", verdict: "Travels", tone: "cool" },
  ];
  return (
    <div className="dg dg-layers">
      <p className="dg-over">What an AI pipeline inherits from a method written for people</p>
      <ol>
        {layers.map((layer) => (
          <li key={layer.name} className={layer.tone}>
            <div className="layer">
              <h3>{layer.name}</h3>
              <p>{layer.holds}</p>
              <span className={`tag ${layer.tone}`}>{layer.verdict}</span>
            </div>
            {layer.link && (
              <p className="link">
                {layer.link} <span aria-hidden="true">↓</span>
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Exam scores at each milestone, as reported in the article. Bars are to scale, from zero. */
export function TtProgress() {
  const steps = [
    { name: "First dry run", note: "No automation, no scripts", score: 41 },
    { name: "axe-core added", note: "Baseline automated checks", score: 52, gain: "+11" },
    { name: "Prompt edit", note: "“Not Tested” redefined, so the reasoner has to commit", score: 59, gain: "+7", marked: true },
    { name: "Frameset fix", note: "Frame content was never being read", score: 72, gain: "+13" },
    { name: "Blind interactive runs", note: "Playwright drives focus and page state", from: 77, score: 81.4 },
  ];
  return (
    <div className="dg dg-bars">
      <p className="dg-over">Score on the Trusted Tester exam, test condition not given</p>
      <ol>
        {steps.map((step) => (
          <li key={step.name} className={step.marked ? "marked" : undefined}>
            <div className="what">
              <strong>{step.name}</strong>
              <span>{step.note}</span>
            </div>
            <div className="track" aria-hidden="true">
              <i style={{ width: `${step.from ?? step.score}%` }} />
              {step.from && <i className="range" style={{ left: `${step.from}%`, width: `${step.score - step.from}%` }} />}
            </div>
            <div className="score">
              {step.from ? `${step.from}–${step.score}%` : `${step.score}%`}
              {step.gain && <span>{step.gain}</span>}
            </div>
          </li>
        ))}
      </ol>
      <ol className="apart">
        <li>
          <div className="what">
            <strong>Directed exam</strong>
            <span>Each question names the test condition first. A different task.</span>
          </div>
          <div className="track" aria-hidden="true">
            <i style={{ width: "95%" }} />
          </div>
          <div className="score">95%</div>
        </li>
      </ol>
    </div>
  );
}

/** The two kinds of failure, using only the tests the article describes. */
export function TtFailures() {
  return (
    <div className="dg dg-split">
      <div className="pair">
        <section>
          <header>
            <h3>Evidence failures</h3>
            <span className="tag cool">Engineering problem</span>
          </header>
          <p className="gist">The right question, asked of a page state the tool could not reach.</p>
          <ul>
            <li>
              <b>2.A</b> Audio starts after an interaction, so it is not in the DOM snapshot.
            </li>
            <li>
              <b>5.H</b> The confirmation step sits behind a payment the tool could not complete.
            </li>
            <li>
              <b>2.D</b> The carousel updates on an interval longer than the observation window.
            </li>
          </ul>
        </section>
        <section>
          <header>
            <h3>Judgment failures</h3>
            <span className="tag warm">Expertise problem</span>
          </header>
          <p className="gist">The evidence was in hand. The verdict was still wrong.</p>
          <ul>
            <li>
              <b>7.A</b> It can read the alt text. It cannot reliably judge whether it is equivalent.
            </li>
            <li>
              <b>12.B</b> It failed “EFG General Hospital” as a page title. The exam passes it.
            </li>
            <li>
              <b>9.C</b> It checked that labels match. The test asks whether the function matches.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

/** Where rules were enough, where the reasoner helped, and where a person still has to decide. */
export function TtSpectrum() {
  const bands = [
    {
      name: "Rules are enough",
      gist: "axe-core handled these. The LLM added little.",
      items: ["Whether a frame has a title", "Contrast against a numeric threshold"],
    },
    {
      name: "The reasoner earns its place",
      gist: "The test types rule-based tools miss.",
      items: ["Consistency across pages (9.B, 9.C)", "Keyboard access logic (4.A, 4.B)", "Questions about the method itself"],
    },
    {
      name: "A person still decides",
      gist: "Criteria that ask whether something is adequate, not whether it exists.",
      items: ["Is the alt text equivalent? (7.A)", "Is the background image the only means? (7.C)", "Is color the only differentiator? (13.A)"],
    },
  ];
  return (
    <div className="dg dg-bands">
      <ol>
        {bands.map((band) => (
          <li key={band.name}>
            <h3>{band.name}</h3>
            <p className="gist">{band.gist}</p>
            <ul>
              {band.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="dg-axis scale" aria-hidden="true">
        <span>Deterministic</span>
        <span>Interpretive</span>
      </p>
    </div>
  );
}

const BLIND_TOTAL = 70;
const BLIND_CORRECT = 57;

/** The best blind run, one square per question. */
export function TtHandoff() {
  return (
    <div className="dg dg-waffle">
      <p className="dg-over">Best blind run, one square per question</p>
      <div
        className="cells"
        role="img"
        aria-label={`${BLIND_TOTAL} squares, one per exam question. ${BLIND_CORRECT} are filled, for verdicts the tool got right. ${BLIND_TOTAL - BLIND_CORRECT} are outlined, for verdicts it got wrong.`}
      >
        {Array.from({ length: BLIND_TOTAL }, (_, i) => (
          <i key={i} className={i < BLIND_CORRECT ? "hit" : undefined} />
        ))}
      </div>
      <dl>
        <div>
          <dt>{BLIND_CORRECT}</dt>
          <dd>correct verdicts, each with its evidence attached</dd>
        </div>
        <div className="miss">
          <dt>{BLIND_TOTAL - BLIND_CORRECT}</dt>
          <dd>wrong, and the part of the audit a person cannot skip</dd>
        </div>
      </dl>
    </div>
  );
}
