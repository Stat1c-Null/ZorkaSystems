"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; vx: number; vy: number; r: number; phase: number };
type Packet = { from: number; to: number; t: number; speed: number; hops: number };

const LINK = 150;

/** Site-wide living background: a drifting constellation with data packets hopping between stars. */
export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let packets: Packet[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(150, Math.round((width * height) / 12000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.5,
        phase: Math.random() * Math.PI * 2,
      }));
      packets = [];
    };

    const neighbour = (i: number, not: number) => {
      const options: number[] = [];
      for (let j = 0; j < stars.length; j++) {
        if (j === i || j === not) continue;
        if (Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y) < LINK) options.push(j);
      }
      return options.length ? options[Math.floor(Math.random() * options.length)] : -1;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!still) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(4, 102, 200, ${(1 - d / LINK) * 0.38})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dp < 220) {
          ctx.strokeStyle = `rgba(92, 200, 255, ${(1 - dp / 220) * 0.6})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0015 + s.phase);
        ctx.fillStyle = `rgba(151, 200, 255, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!still) {
        if (packets.length < 14 && Math.random() < 0.06 && stars.length > 1) {
          const from = Math.floor(Math.random() * stars.length);
          const to = neighbour(from, -1);
          if (to >= 0) packets.push({ from, to, t: 0, speed: 0.012 + Math.random() * 0.02, hops: 5 });
        }
        packets = packets.filter((p) => {
          p.t += p.speed;
          const a = stars[p.from];
          const b = stars[p.to];
          if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) > LINK * 1.3) return false;
          const x = a.x + (b.x - a.x) * Math.min(p.t, 1);
          const y = a.y + (b.y - a.y) * Math.min(p.t, 1);
          ctx.fillStyle = "rgba(255, 166, 61, 0.95)";
          ctx.shadowColor = "#ffa63d";
          ctx.shadowBlur = 12;
          ctx.fillRect(x - 1.6, y - 1.6, 3.2, 3.2);
          ctx.shadowBlur = 0;
          if (p.t >= 1) {
            const next = neighbour(p.to, p.from);
            if (next < 0 || p.hops <= 0) return false;
            p.from = p.to;
            p.to = next;
            p.t = 0;
            p.hops -= 1;
          }
          return true;
        });
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onResize = () => {
      resize();
      if (still) draw(0);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__aurora backdrop__aurora--a" />
      <div className="backdrop__aurora backdrop__aurora--b" />
      <canvas ref={ref} className="backdrop__canvas" />
      <div className="backdrop__vignette" />
    </div>
  );
}
