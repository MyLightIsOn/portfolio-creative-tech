import type { CSSProperties, ReactNode } from "react";

/** A label or dot placed by percentage, so it keeps its size while the drawing underneath stretches. */
const at = (x: number, y: number): CSSProperties => ({ left: `${x}%`, top: `${y}%` });

function Label({ x, y, align, tone, children }: { x: number; y: number; align?: "end" | "center"; tone?: string; children: ReactNode }) {
  return (
    <span className={["dg-label", align, tone].filter(Boolean).join(" ")} style={at(x, y)}>
      {children}
    </span>
  );
}

/** After Lee & See (2004): trust plotted against capability, with calibration on the diagonal. */
export function TrustCalibration() {
  return (
    <div
      className="dg dg-map"
      role="img"
      aria-label="A square plot. The horizontal axis is what the system can actually do, the vertical axis is how much the user trusts it. A diagonal line marks calibrated trust, labelled appropriate reliance. Above the line, where trust runs ahead of capability, is misuse. Below it, where capability runs ahead of trust, is disuse."
    >
      <p className="dg-axis y">How much it is trusted ↑</p>
      <div className="dg-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon className="warm-fill" points="0,100 0,0 100,0" />
          <polygon className="cool-fill" points="0,100 100,100 100,0" />
          <line className="target" x1="0" y1="100" x2="100" y2="0" />
        </svg>
        <div className="dg-zone warm" style={at(6, 10)}>
          <strong>Misuse</strong>
          <span>Trust runs ahead of what the system can do.</span>
        </div>
        <div className="dg-zone cool end" style={at(94, 90)}>
          <strong>Disuse</strong>
          <span>The system can do more than the user will let it.</span>
        </div>
        <span className="dg-pill" style={at(50, 50)}>
          Appropriate reliance
        </span>
      </div>
      <p className="dg-axis x">What the system can actually do →</p>
    </div>
  );
}

/** Mayer et al. (1995), with the spread of a clear failure from Baughan et al. (2023). */
export function TrustComponents() {
  const parts = [
    { name: "Ability", asks: "Can it do this particular task?", fails: "Trust earned in one domain gets spent in another." },
    { name: "Benevolence", asks: "Whose interest is it serving?", fails: "A nudge helps the product more than the user." },
    { name: "Integrity", asks: "Does it deliver what it implies?", fails: "Uncertain output arrives in a confident tone." },
  ];
  return (
    <div className="dg dg-triad">
      <ol>
        {parts.map((part, i) => (
          <li key={part.name} className={i === 2 ? "origin" : undefined}>
            <h3>{part.name}</h3>
            <p className="asks">{part.asks}</p>
            <p className="fails">
              <span>Fails when</span>
              {part.fails}
            </p>
          </li>
        ))}
      </ol>
      <p className="dg-spread">
        <span aria-hidden="true">←</span> A clear failure here does not stay here. It rewrites how the user reads the other two.
      </p>
    </div>
  );
}

/** The article's central picture. The shape is an illustration of the cited findings, not plotted data. */
export function TrustLedger() {
  return (
    <div
      className="dg dg-ledger"
      role="img"
      aria-label="An illustrative line chart of trust over repeated interactions, against a flat dashed line for what the system can actually do. Trust starts above that line, climbs slowly through reliable outputs, then drops almost vertically after one visible error to well below the line. It recovers slowly and stays below both its earlier peak and the system's actual capability. The area where trust sits above capability is marked borrowed. The area where it sits below is marked unused."
    >
      <p className="dg-axis y">Trust ↑</p>
      <div className="dg-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="warm-fill" d="M0,30 C18,24 36,14 52,12 L53.63,50 L0,50 Z" />
          <path className="cool-fill" d="M53.63,50 L55,82 C66,78 82,68 100,63 L100,50 Z" />
          <line className="capability" x1="0" y1="50" x2="100" y2="50" />
          <path className="trust" d="M0,30 C18,24 36,14 52,12 L55,82 C66,78 82,68 100,63" />
        </svg>
        <i className="dg-dot" style={at(0, 30)} />
        <i className="dg-dot" style={at(52, 12)} />
        <i className="dg-dot warm" style={at(55, 82)} />
        <Label x={1.5} y={15}>
          Starts high
        </Label>
        <Label x={18} y={37} tone="warm">
          Borrowed
        </Label>
        <Label x={56.5} y={7}>
          One visible error
        </Label>
        <Label x={99} y={43} align="end" tone="gold">
          Actual capability
        </Label>
        <Label x={72} y={55} tone="cool">
          Unused
        </Label>
        <Label x={99} y={87} align="end">
          Slow, partial repair
        </Label>
      </div>
      <p className="dg-axis x">Interactions over time →</p>
      <ul className="dg-legend">
        <li className="warm">Borrowed: trust beyond what the system can do</li>
        <li className="cool">Unused: capability the user no longer relies on</li>
      </ul>
    </div>
  );
}

/** Two outputs from one tool. The sample content is made up to show the contrast. */
export function TrustOutputs() {
  return (
    <div className="dg dg-outputs">
      <p className="dg-over">Same interface. Same confident tone.</p>
      <div className="pair">
        <section>
          <header>
            <h3>Structured log</h3>
            <span className="tag cool">Deterministic</span>
          </header>
          <div className="sample log">
            <span>1.4.3 Contrast (Minimum)</span>
            <span>button.primary</span>
            <span>3.1:1, needs 4.5:1</span>
            <b>Fail</b>
          </div>
          <dl>
            <dt>To check it</dt>
            <dd>Inspect the element. It takes seconds.</dd>
            <dt>When it is wrong</dt>
            <dd>It is visibly wrong.</dd>
          </dl>
        </section>
        <section>
          <header>
            <h3>Generated narrative</h3>
            <span className="tag warm">Probabilistic</span>
          </header>
          <div className="sample prose">
            The primary button does not meet minimum contrast requirements, which may prevent users with low vision from perceiving the control…
          </div>
          <dl>
            <dt>To check it</dt>
            <dd>An expert has to read it closely.</dd>
            <dt>When it is wrong</dt>
            <dd>It still sounds right.</dd>
          </dl>
        </section>
      </div>
    </div>
  );
}
