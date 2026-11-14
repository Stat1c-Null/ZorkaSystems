"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Wipes its children into view the first time they scroll on screen. */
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          watcher.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
