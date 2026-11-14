"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import LogoMark from "./LogoMark";

/** The frame around the viewport: traced border, corner brackets, live clock and scroll readout. */
export default function HudFrame() {
  const pathname = usePathname();
  const clock = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const percent = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = () => {
      if (clock.current) {
        clock.current.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
      }
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.current?.style.setProperty("--p", progress.toFixed(4));
      if (percent.current) {
        percent.current.textContent = String(Math.round(progress * 100)).padStart(3, "0");
      }
    };
    tick();
    onScroll();
    const timer = window.setInterval(tick, 1000);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const route = pathname === "/" ? "home" : pathname.slice(1).replaceAll("/", " / ");

  return (
    <div className="hud">
      <div className="hud__border" />
      <div className="hud__edge hud__edge--t" />
      <div className="hud__edge hud__edge--r" />
      <div className="hud__edge hud__edge--b" />
      <div className="hud__edge hud__edge--l" />
      <div className="hud__ticks hud__ticks--l" />
      <div className="hud__ticks hud__ticks--r" />
      <span className="hud__corner hud__corner--tl" />
      <span className="hud__corner hud__corner--tr" />
      <span className="hud__corner hud__corner--bl" />
      <span className="hud__corner hud__corner--br" />
      <span className="hud__scroll" ref={bar} />

      <Link href="/" className="hud__logo" aria-label="Zorka Systems, home">
        <LogoMark />
        <span>
          Zorka <span>Systems</span>
        </span>
      </Link>

      <div className="hud__read hud__read--l" aria-hidden="true">
        <i className="hud__dot" />
        <span>Online</span>
        <span ref={clock}>--:--:--</span>
      </div>
      <div className="hud__read hud__read--r" aria-hidden="true">
        <span>{route}</span>
        <span>
          Scroll <b ref={percent}>000</b>
        </span>
      </div>
    </div>
  );
}
