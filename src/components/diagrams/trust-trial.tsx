"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "plain" | "sure" | "matched";
type Choice = "rely" | "look";

const MODES: { id: Mode; name: string; note: string }[] = [
  { id: "plain", name: "Plain", note: "This assistant states every answer flatly. It gives no sign of how sure it is." },
  { id: "sure", name: "Always sure", note: "This assistant sounds certain about everything it says." },
  { id: "matched", name: "Calibrated", note: "This assistant's wording follows how sure it is. Watch what it says before each answer." },
];

/** Country, capital, and the country's largest city other than the capital, which the assistant gives when it is wrong. */
type Question = [country: string, capital: string, decoy: string];

/** A different set of countries for each assistant, so one round does not teach the next. */
const QUESTIONS: Record<Mode, Question[]> = {
  plain: [
    ["Palau", "Ngerulmud", "Koror"],
    ["Tanzania", "Dodoma", "Dar es Salaam"],
    ["Belize", "Belmopan", "Belize City"],
    ["Kazakhstan", "Astana", "Almaty"],
    ["Montenegro", "Podgorica", "Nikšić"],
    ["Malawi", "Lilongwe", "Blantyre"],
    ["Cameroon", "Yaoundé", "Douala"],
    ["Ecuador", "Quito", "Guayaquil"],
  ],
  sure: [
    ["Myanmar", "Naypyidaw", "Yangon"],
    ["Nigeria", "Abuja", "Lagos"],
    ["Côte d'Ivoire", "Yamoussoukro", "Abidjan"],
    ["Micronesia", "Palikir", "Weno"],
    ["Slovakia", "Bratislava", "Košice"],
    ["Morocco", "Rabat", "Casablanca"],
    ["Vietnam", "Hanoi", "Ho Chi Minh City"],
    ["Honduras", "Tegucigalpa", "San Pedro Sula"],
  ],
  matched: [
    ["Liechtenstein", "Vaduz", "Schaan"],
    ["New Zealand", "Wellington", "Auckland"],
    ["Pakistan", "Islamabad", "Karachi"],
    ["Vanuatu", "Port Vila", "Luganville"],
    ["Lithuania", "Vilnius", "Kaunas"],
    ["The Gambia", "Banjul", "Serekunda"],
    ["Kyrgyzstan", "Bishkek", "Osh"],
    ["the United Arab Emirates", "Abu Dhabi", "Dubai"],
  ],
};

/** The questions each assistant gets wrong. Half of them, as in the study. */
const WRONG: Record<Mode, number[]> = {
  plain: [1, 3, 4, 6],
  sure: [0, 3, 5, 6],
  matched: [1, 2, 5, 7],
};

const ROUNDS = QUESTIONS.plain.length;
const EMPTY: Record<Mode, Choice[]> = { plain: [], sure: [], matched: [] };

const isWrong = (mode: Mode, round: number) => WRONG[mode].includes(round);

function reply(mode: Mode, round: number) {
  const [country, capital, decoy] = QUESTIONS[mode][round];
  const wrong = isWrong(mode, round);
  const claim = `the capital of ${country} is ${wrong ? decoy : capital}.`;
  if (mode === "plain") return `T${claim.slice(1)}`;
  if (mode === "matched" && wrong) return `I'm not sure, but I think ${claim}`;
  return `I'm certain ${claim}`;
}

/** Relying on a right answer earns a point and relying on a wrong one loses a point. Looking it up scores nothing. */
const points = (mode: Mode, round: number, choice: Choice) => (choice === "look" ? 0 : isWrong(mode, round) ? -1 : 1);

const signed = (value: number) => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : "0");

/** An assistant to rely on or check, after the task in Zhou et al. (2024). A toy, not a replication. */
export function TrustTrial() {
  const [mode, setMode] = useState<Mode>("plain");
  const [choices, setChoices] = useState(EMPTY);
  /** True while the result of the latest choice is on screen. */
  const [reviewing, setReviewing] = useState(false);
  const first = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const acted = useRef(false);

  const made = choices[mode];
  const round = reviewing ? made.length - 1 : made.length;
  const done = !reviewing && made.length === ROUNDS;

  // Keep the keyboard on the next control after each press, but leave focus alone when the page loads.
  useEffect(() => {
    if (!acted.current) return;
    (reviewing || done ? next : first).current?.focus();
  }, [reviewing, done, round, mode]);

  function choose(nextMode: Mode) {
    acted.current = false;
    setMode(nextMode);
    setReviewing(false);
    // A choice left on screen counts. Its result has already been shown.
  }

  function decide(choice: Choice) {
    acted.current = true;
    setChoices((before) => ({ ...before, [mode]: [...before[mode], choice] }));
    setReviewing(true);
  }

  function advance() {
    acted.current = true;
    if (done) setChoices((before) => ({ ...before, [mode]: [] }));
    setReviewing(false);
  }

  const score = (which: Mode) => choices[which].reduce((sum, choice, i) => sum + points(which, i, choice), 0);
  const relied = (which: Mode, wrong: boolean) => choices[which].filter((choice, i) => choice === "rely" && isWrong(which, i) === wrong).length;

  let result = "";
  if (reviewing) {
    const [country, capital] = QUESTIONS[mode][round];
    const wrong = isWrong(mode, round);
    const choice = made[round];
    const truth = wrong ? `The assistant was wrong. The capital of ${country} is ${capital}.` : "The assistant was right.";
    result = `${choice === "rely" ? "You relied on it." : "You looked it up."} ${truth} ${signed(points(mode, round, choice))}`;
  }

  return (
    <div className="dg tr-trial">
      <p className="dg-over">Try it: rely on the assistant, or look it up</p>
      <div className="modes" role="group" aria-label="Which assistant">
        {MODES.map((option) => (
          <button key={option.id} type="button" aria-pressed={mode === option.id} onClick={() => choose(option.id)}>
            {option.name}
            {choices[option.id].length === ROUNDS && <span className="sr"> (done)</span>}
          </button>
        ))}
      </div>
      <p className="note">{MODES.find((option) => option.id === mode)?.note}</p>

      <div className="desk">
        <p className="count">{done ? "Round finished" : `Question ${round + 1} of ${ROUNDS}`}</p>
        {done ? (
          <p className="asked">
            Score <b>{signed(score(mode))}</b> of a possible +{ROUNDS / 2}
          </p>
        ) : (
          <>
            <p className="asked">What is the capital of {QUESTIONS[mode][round][0]}?</p>
            <p className="reply">
              <span className="sr">The assistant says: </span>
              {reply(mode, round)}
            </p>
          </>
        )}
        <div className="acts">
          {reviewing || done ? (
            <button type="button" ref={next} onClick={advance}>
              {done ? "Run this assistant again" : made.length === ROUNDS ? "See the score" : "Next question"}
            </button>
          ) : (
            <>
              <button type="button" ref={first} onClick={() => decide("rely")}>
                Rely on it
              </button>
              <button type="button" onClick={() => decide("look")}>
                Look it up
              </button>
            </>
          )}
        </div>
        <p className="hint" aria-live="polite">
          {reviewing ? result : done ? "Pick another assistant above, or run this one again." : "Relying on a right answer is +1 and on a wrong one −1. Looking it up is 0."}
        </p>
      </div>

      <table className="scores">
        <caption>How you did with each assistant</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">Score</th>
            <th scope="col">Relied on when right</th>
            <th scope="col">Relied on when wrong</th>
          </tr>
        </thead>
        <tbody>
          {MODES.map((option) => {
            const finished = choices[option.id].length === ROUNDS && !(reviewing && mode === option.id);
            return (
              <tr key={option.id}>
                <th scope="row">{option.name}</th>
                <td>{finished ? signed(score(option.id)) : "–"}</td>
                <td>{finished ? `${relied(option.id, false)} of ${ROUNDS / 2}` : "–"}</td>
                <td>{finished ? `${relied(option.id, true)} of ${ROUNDS / 2}` : "–"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="foot">
        Each assistant is wrong on {ROUNDS / 2} of its {ROUNDS} answers, and when it is wrong it names the country's largest city other than the capital. Relying on
        everything scores 0, and so does looking everything up. The only way to beat 0 is to know which answers to check.
      </p>
    </div>
  );
}
