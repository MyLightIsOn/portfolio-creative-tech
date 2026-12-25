"use client";

import { useRef, useState } from "react";

type Mode = "static" | "moving" | "fading";

const MODES: { id: Mode; name: string; note: string }[] = [
  { id: "static", name: "Static", note: "Nothing changes between selections." },
  { id: "moving", name: "Moving", note: "The three items the menu expects next move to the top. The rest close up behind them." },
  { id: "fading", name: "Fading", note: "The three expected items appear at once and the rest fade in over half a second. Nothing moves." },
];

/** A different set of words for each menu, as the studies did, so one round does not teach the next. */
const WORDS: Record<Mode, string[]> = {
  static: ["Merlot", "Shiraz", "Riesling", "Malbec", "Oslo", "Lima", "Cairo", "Hanoi", "Cedar", "Maple", "Birch", "Alder"],
  moving: ["Violin", "Cello", "Oboe", "Harp", "Basalt", "Granite", "Slate", "Marble", "Heron", "Finch", "Wren", "Swift"],
  fading: ["Saffron", "Cumin", "Fennel", "Clove", "Denim", "Linen", "Tweed", "Velvet", "Otter", "Lynx", "Badger", "Stoat"],
};

/** Positions to pick, the same for every menu. A few items come up often, as they do in real use. */
const SEQUENCE = [6, 2, 6, 9, 6, 2, 4, 6, 9, 2, 6, 11, 6, 2];

/** What the menu expects before each selection: the three most recently picked items. */
const EXPECTED = (() => {
  let recent = [6, 2, 9];
  return SEQUENCE.map((target) => {
    const now = recent;
    recent = [target, ...recent.filter((position) => position !== target)].slice(0, 3);
    return now;
  });
})();

const HITS = SEQUENCE.filter((target, i) => EXPECTED[i].includes(target)).length;

function median(values: number[]) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const seconds = (value: number | null) => (value === null ? "–" : `${(value / 1000).toFixed(2)} s`);

/** Three menus to try, after Findlater and McGrenere (2004) and Findlater et al. (2009). A toy, not a replication. */
export function GuTrial() {
  const [mode, setMode] = useState<Mode>("static");
  const [open, setOpen] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const [times, setTimes] = useState<Record<Mode, number[]>>({ static: [], moving: [], fading: [] });
  const openedAt = useRef(0);
  const opener = useRef<HTMLButtonElement>(null);

  const trial = times[mode].length;
  const done = trial === SEQUENCE.length;
  const target = SEQUENCE[trial];
  const expected = done || mode === "static" ? [] : EXPECTED[trial];
  const words = WORDS[mode];
  const all = words.map((_, position) => position);
  const top = mode === "moving" ? all.filter((position) => expected.includes(position)) : [];
  const rest = all.filter((position) => !top.includes(position));

  function choose(next: Mode) {
    setMode(next);
    setOpen(false);
    setWrong(null);
  }

  function press() {
    if (open) return;
    if (done) {
      setTimes((before) => ({ ...before, [mode]: [] }));
      return;
    }
    openedAt.current = performance.now();
    setOpen(true);
  }

  function pick(position: number) {
    if (position !== target) {
      setWrong(position);
      return;
    }
    const elapsed = performance.now() - openedAt.current;
    setTimes((before) => ({ ...before, [mode]: [...before[mode], elapsed] }));
    setOpen(false);
    setWrong(null);
    opener.current?.focus();
  }

  const item = (position: number) => (
    <li key={position} className={mode === "fading" && !expected.includes(position) ? "late" : undefined}>
      <button type="button" className={wrong === position ? "wrong" : undefined} onClick={() => pick(position)}>
        {words[position]}
      </button>
    </li>
  );

  return (
    <div className="dg gu-trial">
      <p className="dg-over">Try it: find fourteen items in each menu</p>
      <div className="modes" role="group" aria-label="Which menu">
        {MODES.map((option) => (
          <button key={option.id} type="button" aria-pressed={mode === option.id} onClick={() => choose(option.id)}>
            {option.name}
            {times[option.id].length === SEQUENCE.length && <span className="sr"> (done)</span>}
          </button>
        ))}
      </div>
      <p className="note">{MODES.find((option) => option.id === mode)?.note}</p>

      <div className="bench">
        <div className="desk">
          <p className="count">{done ? "Round finished" : `Selection ${trial + 1} of ${SEQUENCE.length}`}</p>
          <p className="find" aria-live="polite">
            {done ? (
              <>
                Median <b>{seconds(median(times[mode]))}</b>
              </>
            ) : (
              <>
                Find <b className="word">{words[target]}</b>
              </>
            )}
          </p>
          <button type="button" className="open" ref={opener} aria-disabled={open} onClick={press}>
            {done ? "Run this menu again" : "Open the menu"}
          </button>
          <p className="hint" aria-live="polite">
            {wrong !== null ? `Not ${words[wrong]}. Keep looking.` : open ? "The clock is running." : done ? "Pick another menu above, or run this one again." : "The clock starts when the menu opens."}
          </p>
        </div>

        <div className={`menu ${mode}`}>
          {open ? (
            <ul key={`${mode}-${trial}`} aria-label={`${MODES.find((option) => option.id === mode)?.name} menu`}>
              {top.map(item)}
              {top.length > 0 && <li className="split" role="separator" />}
              {rest.map(item)}
            </ul>
          ) : (
            <p className="closed">The menu is closed</p>
          )}
        </div>
      </div>

      <table className="scores">
        <caption>Your median time to find an item</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">All selections</th>
            <th scope="col">Menu guessed right</th>
            <th scope="col">Menu guessed wrong</th>
          </tr>
        </thead>
        <tbody>
          {MODES.map((option) => {
            const round = times[option.id];
            const finished = round.length === SEQUENCE.length;
            const split = (hit: boolean) => (finished ? median(round.filter((_, i) => EXPECTED[i].includes(SEQUENCE[i]) === hit)) : null);
            return (
              <tr key={option.id}>
                <th scope="row">{option.name}</th>
                <td>{seconds(finished ? median(round) : null)}</td>
                <td>{seconds(split(true))}</td>
                <td>{seconds(split(false))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="foot">
        The moving and fading menus expect the three items you picked most recently, which is right for {HITS} of the {SEQUENCE.length} selections. The
        static row is split the same way for comparison. It makes no guesses.
      </p>
    </div>
  );
}
