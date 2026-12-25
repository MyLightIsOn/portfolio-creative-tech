/** Findlater and McGrenere (2004): mean time for the second block of 200 selections, and how people ranked the menus. */
export function GuMenus() {
  const rows = [
    { name: "Static", note: "The top four never change", time: 306.5 },
    { name: "Adaptable", note: "The person picks the top four", time: 318.8 },
    { name: "Adaptive", note: "An algorithm picks, and keeps picking", time: 331.6, marked: true },
  ];
  const ranks = [
    { name: "Preferred adaptable", value: "15", of: "of 27" },
    { name: "Preferred adaptive", value: "8", of: "of 27" },
    { name: "Preferred static", value: "4", of: "of 27" },
    { name: "Found adaptive the most frustrating", value: "15", of: "of 26" },
  ];
  return (
    <div className="dg dg-bars">
      <p className="dg-over">Mean time to make 200 menu selections, 27 people</p>
      <ol>
        {rows.map((row) => (
          <li key={row.name} className={row.marked ? "marked" : undefined}>
            <div className="what">
              <strong>{row.name}</strong>
              <span>{row.note}</span>
            </div>
            <div className="track" aria-hidden="true">
              <i style={{ width: `${(row.time / 350) * 100}%` }} />
            </div>
            <div className="score">{row.time} s</div>
          </li>
        ))}
      </ol>
      <dl className="dg-stats ruled">
        {ranks.map((rank) => (
          <div key={rank.name}>
            <dt>{rank.name}</dt>
            <dd>
              <b>{rank.value}</b> {rank.of}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Gajos et al. (2006): three ways to promote a command, and how each did against plain Word. */
export function GuDesigns() {
  const designs = [
    {
      name: "Split",
      does: "Copies promoted commands to an extra toolbar. Nothing else moves.",
      result: "Faster than plain Word, and ranked first.",
      worked: true,
    },
    {
      name: "Moving",
      does: "Lifts a command out of its pop-up menu onto the main toolbar. Its neighbours shift to make room.",
      result: "Not significantly faster than plain Word.",
    },
    {
      name: "Visual Popout",
      does: "Leaves everything in place and highlights promoted commands in magenta.",
      result: "Rated below Split. People found it distracting.",
    },
  ];
  return (
    <div className="dg dg-triad">
      <p className="dg-over">Three adaptive toolbars for Microsoft Word</p>
      <ol>
        {designs.map((design) => (
          <li key={design.name} className={design.worked ? "origin" : undefined}>
            <h3>{design.name}</h3>
            <p className="asks">{design.does}</p>
            <p className="fails">
              <span>Result</span>
              {design.result}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Gajos et al. (2008), Table 1: the four conditions. */
export function GuTradeoff() {
  const columns = ["Random, 50%", "Random, 70%", "Predictable, 50%", "Predictable, 70%"];
  const rows = [
    { name: "Time for the task set", values: ["196 s", "176 s", "199 s", "177 s"] },
    { name: "Found it useful", values: ["3.36", "4.77", "3.73", "4.77"] },
    { name: "Found it predictable", values: ["2.41", "3.00", "3.82", "4.43"] },
    { name: "Felt in control", values: ["3.19", "4.27", "4.41", "5.05"] },
  ];
  return (
    <div className="dg dg-table gu-grid" role="region" aria-label="Results by condition" tabIndex={0}>
      <table>
        <caption className="dg-over">A toolbar that guesses, by how it chose and how often it was right</caption>
        <thead>
          <tr>
            <td />
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              {row.values.map((value, i) => (
                <td key={columns[i]}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="gu-read">Read across a row. Time follows accuracy. The feeling of control follows both.</p>
    </div>
  );
}

/** Gajos, Wobbrock and Weld (2008): one dialog laid out for two people, and the headline results. */
export function GuAbility() {
  const facts = [
    { name: "Faster than the default", value: "26.4%" },
    { name: "Fewer errors", value: "73%" },
    { name: "Of the gap to able-bodied users closed", value: "62%" },
    { name: "Participants with motor impairments", value: "11" },
  ];
  return (
    <div className="dg gu-ability">
      <p className="dg-over">One font dialog, generated for two people</p>
      <div className="pair">
        <section>
          <header>
            <h3>Fast, not precise</h3>
            <span className="tag cool">MI02</span>
          </header>
          <div className="gu-wire tabs" aria-hidden="true">
            <div className="tab-row">
              <i className="on" />
              <i />
              <i />
            </div>
            <div className="body">
              {Array.from({ length: 6 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
          <p className="gist">Every target at least 30 pixels. The cost is tabs.</p>
        </section>
        <section>
          <header>
            <h3>Precise, not fast</h3>
            <span className="tag cool">MI04</span>
          </header>
          <div className="gu-wire dense" aria-hidden="true">
            <div className="body">
              {Array.from({ length: 28 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
          <p className="gist">Everything on one pane, so fewer movements. The cost is small targets and more scrolling.</p>
        </section>
      </div>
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

/** The article's own ordering of the studies: how often the layout changed, and what happened. */
export function GuPace() {
  const rows = [
    {
      pace: "Once per person",
      what: "A whole dialog, generated from a one-time test of how the person moves",
      study: "Gajos, Wobbrock & Weld, 2008",
      result: "Faster, fewer errors, preferred",
      tone: "cool",
    },
    {
      pace: "Once, from four weeks of logs",
      what: "The top section of a split font menu",
      study: "Sears & Shneiderman, 1994",
      result: "17 to 58% faster, and preferred",
      tone: "cool",
    },
    {
      pace: "As often as every selection",
      what: "A marked strip of copies. The original layout is untouched",
      study: "Gajos et al., 2006 and 2008",
      result: "Faster, and more so the better it guessed",
      tone: "cool",
    },
    {
      pace: "As often as every selection",
      what: "Items moved out of their usual place",
      study: "Findlater & McGrenere, 2004",
      result: "Slower than a menu that never changed",
      tone: "warm",
    },
    {
      pace: "Every prompt",
      what: "The whole interface, written from nothing",
      study: "Leviathan et al., 2026",
      result: "Preferred on first look. Repeat use not measured",
      tone: "gold",
    },
  ];
  return (
    <div className="dg gu-pace">
      <div className="head" aria-hidden="true">
        <span>The layout changed</span>
        <span>What changed</span>
        <span>What happened</span>
      </div>
      <ol>
        {rows.map((row) => (
          <li key={row.study}>
            <p className="pace">{row.pace}</p>
            <p className="what">
              {row.what}
              <span>{row.study}</span>
            </p>
            <p className="result">
              <span className={`tag ${row.tone}`}>{row.result}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
