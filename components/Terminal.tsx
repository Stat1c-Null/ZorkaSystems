import type { CSSProperties } from "react";

const LINES = [
  { kind: "cmd", text: "$ zorka new --type web,app,mobile,bot" },
  { kind: "ok", text: "> scope agreed in writing" },
  { kind: "ok", text: "> prototype approved" },
  { kind: "ok", text: "> build passing, preview link live" },
  { kind: "ok", text: "> released to production" },
  { kind: "cmd", text: "$ zorka handover --code --access --docs" },
  { kind: "ok", text: "> everything is yours" },
] as const;

/**
 * A terminal listing how a project runs. Its lines fade in one after another when the
 * surrounding Reveal scrolls into view; the timing lives in CSS, so no script runs here.
 */
export default function Terminal() {
  return (
    <div className="terminal panel" role="img" aria-label="Terminal listing the stages of a project">
      <div className="terminal__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div aria-hidden="true">
        {LINES.map((line, i) => (
          <div
            key={line.text}
            className={`terminal__line terminal__line--${line.kind}`}
            style={{ "--i": i } as CSSProperties}
          >
            {line.text}
            {i === LINES.length - 1 && <span className="terminal__caret" />}
          </div>
        ))}
      </div>
    </div>
  );
}
