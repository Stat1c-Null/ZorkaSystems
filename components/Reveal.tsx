"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** One observer shared by every Reveal on the page, instead of one each. */
let watcher: IntersectionObserver | null = null;

function watch(el: Element) {
  watcher ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        watcher?.unobserve(entry.target);
      }
    },
    { threshold: 0.12 },
  );
  watcher.observe(el);
  return () => watcher?.unobserve(el);
}

/** Fades its children up into place the first time they scroll on screen. */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
