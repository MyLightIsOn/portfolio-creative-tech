/** Budzyń et al. (2025): detection in colonoscopies done without AI, before and after AI arrived. */
export function HlDecline() {
  const rows = [
    { name: "Before AI arrived", note: "The three months before", rate: 28.4 },
    { name: "After working alongside it", note: "The three months after", rate: 22.4, change: "−6 points", marked: true },
  ];
  const facts = [
    { name: "Colonoscopies", value: "1,443" },
    { name: "Endoscopists", value: "19" },
    { name: "Centres", value: "4" },
    { name: "Design", value: "Observational" },
  ];
  return (
    <div className="dg dg-bars">
      <p className="dg-over">Adenoma detection rate, in colonoscopies done without AI</p>
      <ol>
        {rows.map((row) => (
          <li key={row.name} className={row.marked ? "marked" : undefined}>
            <div className="what">
              <strong>{row.name}</strong>
              <span>{row.note}</span>
            </div>
            <div className="track" aria-hidden="true">
              <i style={{ width: `${(row.rate / 30) * 100}%` }} />
            </div>
            <div className="score">
              {row.rate}%{row.change && <span>{row.change}</span>}
            </div>
          </li>
        ))}
      </ol>
      <dl className="dg-stats ruled">
        {facts.map((fact) => (
          <div key={fact.name}>
            <dt>{fact.name}</dt>
            <dd>
              <b>{fact.value}</b>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Bainbridge (1983): the jobs left to the operator are the ones automation undermines. */
export function HlIronies() {
  const jobs = [
    { name: "Watch it run", job: "Monitor that the automation is working.", why: "People cannot hold attention on a source where almost nothing happens." },
    { name: "Take over", job: "Step in when the automation fails.", why: "Skills fade when unused, so the operator is weakest at the moment of takeover." },
    { name: "Check its calls", job: "Judge the machine's decisions as it makes them.", why: "It was installed because it decides better and faster. Bainbridge called this an impossible task." },
  ];
  return (
    <div className="dg dg-triad">
      <p className="dg-over">The three jobs automation leaves to the human</p>
      <ol>
        {jobs.map((job) => (
          <li key={job.name}>
            <h3>{job.name}</h3>
            <p className="asks">{job.job}</p>
            <p className="fails">
              <span>Undermined because</span>
              {job.why}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Casner et al. (2014): which skills survived disuse in the simulator and which did not. */
export function HlSkills() {
  return (
    <div className="dg dg-split">
      <div className="pair">
        <section>
          <header>
            <h3>Hand-eye skills</h3>
            <span className="tag cool">Held up</span>
          </header>
          <p className="gist">Mostly intact, even for pilots who rarely hand-flew.</p>
          <ul className="plain">
            <li>Instrument scanning</li>
            <li>Manual control</li>
          </ul>
        </section>
        <section>
          <header>
            <h3>Thinking skills</h3>
            <span className="tag warm">Decayed</span>
          </header>
          <p className="gist">Worse in pilots who rarely hand-flew.</p>
          <ul className="plain">
            <li>Navigating without the flight computer</li>
            <li>Keeping track of where the flight stood</li>
            <li>Diagnosing failures</li>
          </ul>
        </section>
      </div>
      <div className="pips">
        <div role="img" aria-label="Sixteen dots, one filled.">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} className={i === 0 ? "hit" : undefined} />
          ))}
        </div>
        <p>
          <b>1 of 16</b> pilots flew the manual navigation task without error.
        </p>
      </div>
    </div>
  );
}

/** Lee et al. (2025): which kind of confidence went with more critical thinking, and which with less. */
export function HlConfidence() {
  return (
    <div className="dg dg-conf">
      <p className="dg-over">319 knowledge workers, 936 real tasks, self-reported</p>
      <div className="pair">
        <section>
          <p className="if">More confidence in the AI</p>
          <p className="then warm">
            <span aria-hidden="true">↓</span> Less critical thinking
          </p>
        </section>
        <section>
          <p className="if">More confidence in yourself</p>
          <p className="then cool">
            <span aria-hidden="true">↑</span> More critical thinking
          </p>
        </section>
      </div>
    </div>
  );
}

/** The article's own claim, with Bainbridge's remedies set beside each default. */
export function HlRegime() {
  const rows = [
    { tool: "Always drafts first", trains: "Evaluation, and only evaluation", instead: "Let the person attempt the hard call before the answer appears." },
    { tool: "Shows every output with the same flat confidence", trains: "Acceptance", instead: "Surface confidence unevenly, so scrutiny lands where the system is weak." },
    { tool: "Fills every gap", trains: "Not noticing that gaps exist", instead: "Build unassisted reps into the workflow, and measure them." },
  ];
  return (
    <div className="dg dg-regime">
      <div className="head" aria-hidden="true">
        <span>A tool that</span>
        <span>Trains</span>
        <span>A design that keeps the skill</span>
      </div>
      <ol>
        {rows.map((row) => (
          <li key={row.tool}>
            <p className="tool">
              <span className="sr">A tool that </span>
              {row.tool}
            </p>
            <p className="trains">
              <span className="sr">trains </span>
              {row.trains}
            </p>
            <p className="instead">
              <span className="sr">Instead: </span>
              {row.instead}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The hidden dependency in human-in-the-loop, as the article lays it out. */
export function HlDependency() {
  const steps = [
    { name: "The tool absorbs most of the work", note: "Roughly four fifths of a structured audit." },
    { name: "The expert covers the rest", note: "The fifth that needs judgment." },
    { name: "That judgment came from doing all of it", note: "Years of whole audits, including the part now automated." },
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
        <span>which the expert no longer practices</span>
      </p>
      <p className="exit">
        <span className="tag gold">The maintenance cost</span> Keep that judgment exercised, the way automated cockpits came to require deliberate manual practice.
      </p>
    </div>
  );
}
