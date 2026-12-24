/** An extension overlay on someone else's page, without and with a shadow root around it. */
export function ShadowBoundary() {
  const cases = [
    { name: "Without", tag: "Rules leak", tone: "warm", sealed: false, flows: ["Page CSS rules reach the overlay", "Overlay CSS rules reach the page"] },
    { name: "With", tag: "Rules stop", tone: "cool", sealed: true, flows: ["Page CSS rules stop at the edge", "Overlay CSS rules stay inside"] },
  ];
  return (
    <div className="dg dg-shadow">
      <p className="dg-over">An extension overlay on someone else&rsquo;s page</p>
      <div className="pair">
        {cases.map((item) => (
          <section key={item.name} className={item.tone}>
            <header>
              <h3>{item.name} a shadow root</h3>
              <span className="tag">{item.tag}</span>
            </header>
            <div className="page">
              <span className="who">Host page</span>
              <div className={item.sealed ? "overlay sealed" : "overlay"}>
                <span className="who">{item.sealed ? "Overlay in a shadow root" : "Overlay"}</span>
              </div>
            </div>
            <ul>
              {item.flows.map((flow, i) => (
                <li key={flow}>
                  <span aria-hidden="true">{item.sealed ? "✕" : i === 0 ? "↓" : "↑"}</span> {flow}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
