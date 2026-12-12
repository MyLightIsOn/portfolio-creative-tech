/** How a Panoply book gets made, as the case study describes it: each step is the input to the next. */
export function PanoplyBook() {
  const steps = [
    { name: "Something in her life", holds: "Something her parents tell me, or an event coming up", verdict: "Mine", tone: "cool", link: "suggests" },
    { name: "Words and ideas", holds: "What I want her to learn as she reads", verdict: "Mine", tone: "cool", link: "written into" },
    { name: "Short sentences", holds: "Bite-sized and suited to her age. The second hardest step", verdict: "Mine", tone: "cool", link: "illustrated by" },
    { name: "Pictures", holds: "Generated from style references, edited in Photoshop. The hardest step", verdict: "AI and me", tone: "warm", link: "assembled into" },
    { name: "Activities", holds: "Hear it, read it, then show that she understood", verdict: "Mine", tone: "cool" },
  ];
  return (
    <div className="dg dg-layers">
      <p className="dg-over">From something in her life to a book</p>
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
