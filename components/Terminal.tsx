"use client";

import { useEffect, useState } from "react";

const LINES = [
  { kind: "cmd", text: "$ zorka new --type web,app,mobile,bot" },
  { kind: "ok", text: "> scope agreed in writing" },
  { kind: "ok", text: "> prototype approved" },
  { kind: "ok", text: "> build passing, preview link live" },
  { kind: "ok", text: "> released to production" },
  { kind: "cmd", text: "$ zorka handover --code --access --docs" },
  { kind: "ok", text: "> everything is yours" },
] as const;

const TOTAL = LINES.reduce((sum, line) => sum + line.text.length, 0);
/** How many characters come before each line, so a line knows when its turn starts. */
const OFFSETS = LINES.map((_, i) => LINES.slice(0, i).reduce((sum, line) => sum + line.text.length, 0));

/** A terminal that types out how a project runs, then starts over. */
export default function Terminal() {
  const [typed, setTyped] = useState(TOTAL);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let count = 0;
    let pause = 0;
    const timer = window.setInterval(() => {
      if (count >= TOTAL) {
        pause += 1;
        if (pause > 90) {
          pause = 0;
          count = 0;
        }
      } else {
        count += 1;
      }
      setTyped(count);
    }, 34);
    return () => window.clearInterval(timer);
  }, []);

  const rows = LINES.map((line, i) => ({
    ...line,
    shown: line.text.slice(0, Math.max(0, typed - OFFSETS[i])),
  })).filter((row) => row.shown.length > 0);

  return (
    <div className="terminal panel" role="img" aria-label="Terminal animation showing the stages of a project">
      <div className="terminal__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div aria-hidden="true">
        {rows.map((row, i) => (
          <div key={row.text} className={`terminal__line terminal__line--${row.kind}`}>
            {row.shown}
            {i === rows.length - 1 && <span className="terminal__caret" />}
          </div>
        ))}
        {rows.length === 0 && <span className="terminal__caret" />}
      </div>
    </div>
  );
}
