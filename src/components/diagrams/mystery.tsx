/** Completions from the game's log, May 13 to June 23, 2025. Figures to be rechecked once the exporter is fixed. */
export function MysteryCompletions() {
  const rows = [
    { puzzle: "1. Headings", summit: 220, later: 380 },
    { puzzle: "2. Button names", summit: 219, later: 368 },
    { puzzle: "3. Alternative text", summit: 211, later: 350 },
    { puzzle: "4. Form labels", summit: 186, later: 316 },
    { puzzle: "5. Tables", summit: 166, later: 273 },
    { puzzle: "6. Final room", summit: 160, later: 256 },
  ];
  return (
    <div className="dg dg-table">
      <table>
        <thead>
          <tr>
            <th scope="col">Puzzle</th>
            <th scope="col">Summit morning</th>
            <th scope="col">Next six weeks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.puzzle}>
              <th scope="row">{row.puzzle}</th>
              <td>{row.summit}</td>
              <td>{row.later}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
