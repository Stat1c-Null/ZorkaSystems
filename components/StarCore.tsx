"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;

/** Icosahedron geometry: 12 vertices, 30 edges, 20 faces. Each face grows a spike to form the star. */
function buildStar() {
  const raw: Vec[] = [];
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      raw.push([0, a, b * PHI], [a, b * PHI, 0], [a * PHI, 0, b]);
    }
  }
  const norm = Math.hypot(1, PHI);
  const verts = raw.map(([x, y, z]) => [x / norm, y / norm, z / norm] as Vec);
  const edgeLength = 2 / norm;
  const near = (i: number, j: number) =>
    Math.abs(
      Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]) -
        edgeLength,
    ) < 1e-3;

  const edges: [number, number][] = [];
  const faces: [number, number, number][] = [];
  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      if (!near(i, j)) continue;
      edges.push([i, j]);
      for (let k = j + 1; k < 12; k++) {
        if (near(i, k) && near(j, k)) faces.push([i, j, k]);
      }
    }
  }
  const tips = faces.map(([a, b, c]) => {
    const m: Vec = [
      verts[a][0] + verts[b][0] + verts[c][0],
      verts[a][1] + verts[b][1] + verts[c][1],
      verts[a][2] + verts[b][2] + verts[c][2],
    ];
    const len = Math.hypot(m[0], m[1], m[2]);
    return [m[0] / len, m[1] / len, m[2] / len] as Vec;
  });
  return { verts, edges, faces, tips };
}

const RINGS = [
  { radius: 2.15, tiltX: 1.25, tiltZ: 0.3, speed: 0.5 },
  { radius: 2.55, tiltX: 1.05, tiltZ: -0.7, speed: -0.33 },
  { radius: 2.95, tiltX: 1.4, tiltZ: 1.1, speed: 0.22 },
];

/** The hero centrepiece: a wireframe star that rotates on its own and leans toward the pointer. */
export default function StarCore() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const star = buildStar();
    const target = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ms: number) => {
      const t = still ? 2 : ms / 1000;
      lean.x += (target.x - lean.x) * 0.05;
      lean.y += (target.y - lean.y) * 0.05;

      const rotY = t * 0.28 + lean.x * 0.7;
      const rotX = 0.4 + Math.sin(t * 0.21) * 0.18 + lean.y * 0.45;
      const sy = Math.sin(rotY);
      const cy = Math.cos(rotY);
      const sx = Math.sin(rotX);
      const cx = Math.cos(rotX);
      const unit = Math.min(width, height) * 0.2;
      const midX = width * 0.5;
      const midY = height * 0.48;

      const project = ([x, y, z]: Vec) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const p = 5 / (5 + z2);
        return { x: midX + x1 * unit * p, y: midY + y1 * unit * p, depth: (1.9 - z2) / 3.8 };
      };

      const line = (
        a: ReturnType<typeof project>,
        b: ReturnType<typeof project>,
        rgb: string,
        strength: number,
        widthPx: number,
      ) => {
        const alpha = Math.max(0.06, Math.min(1, (a.depth + b.depth) / 2)) * strength;
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = widthPx;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      };

      ctx.clearRect(0, 0, width, height);

      const halo = ctx.createRadialGradient(midX, midY, 0, midX, midY, unit * 3.2);
      const breathe = 0.2 + 0.08 * Math.sin(t * 1.4);
      halo.addColorStop(0, `rgba(92, 200, 255, ${breathe})`);
      halo.addColorStop(0.35, "rgba(4, 102, 200, 0.12)");
      halo.addColorStop(1, "rgba(4, 102, 200, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      for (const [index, ring] of RINGS.entries()) {
        const cosX = Math.cos(ring.tiltX);
        const sinX = Math.sin(ring.tiltX);
        const cosZ = Math.cos(ring.tiltZ);
        const sinZ = Math.sin(ring.tiltZ);
        const at = (angle: number): Vec => {
          const x = Math.cos(angle) * ring.radius;
          const y = Math.sin(angle) * ring.radius;
          const y1 = y * cosX;
          const z1 = y * sinX;
          return [x * cosZ - y1 * sinZ, x * sinZ + y1 * cosZ, z1];
        };
        let previous = project(at(0));
        for (let step = 1; step <= 72; step++) {
          const next = project(at((step / 72) * Math.PI * 2));
          if (step % 3 !== 0) line(previous, next, "4, 102, 200", 0.75, 1);
          previous = next;
        }
        const satellite = project(at(t * ring.speed + index * 2.1));
        ctx.fillStyle = `rgba(255, 166, 61, ${0.4 + satellite.depth * 0.6})`;
        ctx.shadowColor = "#ffa63d";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(satellite.x, satellite.y, 3 + satellite.depth * 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      const corners = star.verts.map(project);
      for (const [a, b] of star.edges) line(corners[a], corners[b], "4, 102, 200", 0.9, 1.2);

      star.faces.forEach((face, i) => {
        const reach = 1.75 + 0.38 * Math.sin(t * 1.25 + i * 1.7);
        const tip = project([star.tips[i][0] * reach, star.tips[i][1] * reach, star.tips[i][2] * reach]);
        for (const corner of face) {
          line(corners[corner], tip, "92, 200, 255", 0.25, 5);
          line(corners[corner], tip, "150, 220, 255", 1, 1.1);
        }
        ctx.fillStyle = `rgba(232, 238, 249, ${0.25 + tip.depth * 0.75})`;
        ctx.fillRect(tip.x - 1.5, tip.y - 1.5, 3, 3);
      });

      if (!still && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      target.x = ((e.clientX - box.left) / box.width - 0.5) * 2;
      target.y = ((e.clientY - box.top) / box.height - 0.5) * 2;
    };
    const onResize = () => {
      resize();
      if (still) draw(0);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !still) raf = requestAnimationFrame(draw);
    });

    resize();
    raf = requestAnimationFrame(draw);
    watcher.observe(canvas);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      watcher.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
