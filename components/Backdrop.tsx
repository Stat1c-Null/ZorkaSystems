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
      // Deliberately 1:1 even on high-density screens: this canvas covers the whole viewport and
      // is redrawn constantly, and soft stars do not need the extra pixels.
      const dpr = 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(120, Math.round((width * height) / 14000));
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

    // Links are grouped by brightness so each group is one path and one stroke call,
    // instead of one stroke per link.
    const BANDS = [0.07, 0.17, 0.27, 0.36];
    const bands: number[][] = BANDS.map(() => []);
    const FRAME = 1000 / 30;
    let last = 0;

    const draw = (time: number) => {
      // 30 frames a second is enough for slow drift and halves the cost of a full-screen redraw.
      if (!still && time - last < FRAME - 2) {
        raf = requestAnimationFrame(draw);
        return;
      }
      // How many 60 fps steps this frame stands for, so speeds do not depend on the frame rate.
      const step = last ? Math.min((time - last) / (1000 / 60), 4) : 1;
      last = time;

      ctx.clearRect(0, 0, width, height);

      if (!still) {
        for (const s of stars) {
          s.x += s.vx * step;
          s.y += s.vy * step;
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;
        }
      }

      for (const band of bands) band.length = 0;
      const pointerLinks: number[] = [];
      const linkSq = LINK * LINK;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const sq = dx * dx + dy * dy;
          if (sq < linkSq) {
            const closeness = 1 - Math.sqrt(sq) / LINK;
            bands[Math.min(BANDS.length - 1, Math.floor(closeness * BANDS.length))].push(a.x, a.y, b.x, b.y);
          }
        }
        const px = a.x - pointer.x;
        const py = a.y - pointer.y;
        if (px * px + py * py < 220 * 220) pointerLinks.push(a.x, a.y);
      }

      ctx.lineWidth = 1;
      bands.forEach((band, index) => {
        if (!band.length) return;
        ctx.strokeStyle = `rgba(4, 102, 200, ${BANDS[index]})`;
        ctx.beginPath();
        for (let k = 0; k < band.length; k += 4) {
          ctx.moveTo(band[k], band[k + 1]);
          ctx.lineTo(band[k + 2], band[k + 3]);
        }
        ctx.stroke();
      });
      if (pointerLinks.length) {
        ctx.strokeStyle = "rgba(92, 200, 255, 0.32)";
        ctx.beginPath();
        for (let k = 0; k < pointerLinks.length; k += 2) {
          ctx.moveTo(pointerLinks[k], pointerLinks[k + 1]);
          ctx.lineTo(pointer.x, pointer.y);
        }
        ctx.stroke();
      }

      ctx.fillStyle = "rgb(151, 200, 255)";
      for (const s of stars) {
        ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 0.0015 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!still) {
        if (packets.length < 14 && Math.random() < 0.06 * step && stars.length > 1) {
          const from = Math.floor(Math.random() * stars.length);
          const to = neighbour(from, -1);
          if (to >= 0) packets.push({ from, to, t: 0, speed: 0.012 + Math.random() * 0.02, hops: 5 });
        }
        packets = packets.filter((p) => {
          p.t += p.speed * step;
          const a = stars[p.from];
          const b = stars[p.to];
          if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) > LINK * 1.3) return false;
          const x = a.x + (b.x - a.x) * Math.min(p.t, 1);
          const y = a.y + (b.y - a.y) * Math.min(p.t, 1);
          // Glow is two translucent squares rather than shadowBlur, which is slow in Firefox.
          ctx.fillStyle = "rgba(255, 166, 61, 0.14)";
          ctx.fillRect(x - 7, y - 7, 14, 14);
          ctx.fillStyle = "rgba(255, 166, 61, 0.3)";
          ctx.fillRect(x - 4, y - 4, 8, 8);
          ctx.fillStyle = "rgba(255, 166, 61, 0.95)";
          ctx.fillRect(x - 1.6, y - 1.6, 3.2, 3.2);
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
