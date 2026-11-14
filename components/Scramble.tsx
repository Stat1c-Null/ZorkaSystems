"use client";

import { useEffect, useRef } from "react";

const NOISE = "▚▞▓▒░/\\<>[]{}#+=01";

/** Text that decodes itself from noise when it mounts and again whenever it is hovered. */
export default function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;

    const run = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const duration = 500 + text.length * 45;
      const frame = (now: number) => {
        const solved = ((now - start) / duration) * text.length;
        let out = "";
        for (let i = 0; i < text.length; i++) {
          out +=
            i < solved || text[i] === " "
              ? text[i]
              : NOISE[Math.floor(Math.random() * NOISE.length)];
        }
        el.textContent = out;
        if (solved < text.length) raf = requestAnimationFrame(frame);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(frame);
    };

    run();
    const host = el.parentElement;
    host?.addEventListener("pointerenter", run);
    return () => {
      cancelAnimationFrame(raf);
      host?.removeEventListener("pointerenter", run);
      el.textContent = text;
    };
  }, [text]);

  return (
    <span className={className}>
      <span className="vh">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
