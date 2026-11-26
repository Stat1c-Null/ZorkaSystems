"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];
type Point = { x: number; y: number; depth: number };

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
  { radius: 2.0, tiltX: 1.25, tiltZ: 0.3, speed: 0.16 },
  { radius: 2.35, tiltX: 1.05, tiltZ: -0.7, speed: -0.11 },
  { radius: 2.7, tiltX: 1.4, tiltZ: 1.1, speed: 0.07 },
];

/**
 * Lines are sorted into a few brightness bands by depth, and each band is drawn as one path.
 * That is about ten stroke calls a frame instead of one per line.
 */
const BANDS = 5;
const LAYERS = [
  { rgb: "4, 102, 200", strength: 0.85, width: 1 }, // orbit rings and the inner solid
  { rgb: "150, 220, 255", strength: 0.9, width: 1 }, // the spikes
];

/** The hero centrepiece: a wireframe star that turns slowly and leans a little toward the pointer. */
export default function StarCore() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const star = buildStar();
    const buckets = LAYERS.map(() => Array.from({ length: BANDS }, () => [] as number[]));
    const target = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ms: number) => {
      const t = still ? 8 : ms / 1000;
      lean.x += (target.x - lean.x) * 0.03;
      lean.y += (target.y - lean.y) * 0.03;

      const rotY = t * 0.09 + lean.x * 0.35;
      const rotX = 0.4 + Math.sin(t * 0.07) * 0.12 + lean.y * 0.2;
      const sy = Math.sin(rotY);
      const cy = Math.cos(rotY);
      const sx = Math.sin(rotX);
      const cx = Math.cos(rotX);
      const unit = Math.min(width, height) * 0.12;
      const midX = width * 0.5;
      const midY = height * 0.5;

      const project = ([x, y, z]: Vec): Point => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const p = 9 / (9 + z2);
        return {
          x: midX + x1 * unit * p,
          y: midY + y1 * unit * p,
          depth: Math.max(0, Math.min(1, (1.9 - z2) / 3.8)),
        };
      };

      const line = (layer: number, a: Point, b: Point) => {
        const band = Math.min(BANDS - 1, Math.floor(((a.depth + b.depth) / 2) * BANDS));
        buckets[layer][band].push(a.x, a.y, b.x, b.y);
      };

      // The halo behind the star is a CSS layer (.hero__core::before), not drawn here.
      ctx.clearRect(0, 0, width, height);
      for (const layer of buckets) for (const band of layer) band.length = 0;

      const satellites: Point[] = [];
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
        for (let step = 1; step <= 48; step++) {
          const next = project(at((step / 48) * Math.PI * 2));
          if (step % 3 !== 0) line(0, previous, next);
          previous = next;
        }
        satellites.push(project(at(t * ring.speed + index * 2.1)));
      }

      const corners = star.verts.map(project);
      for (const [a, b] of star.edges) line(0, corners[a], corners[b]);

      const tips = star.faces.map((face, i) => {
        // A slow breath rather than a pulse: the spikes move by a few percent over many seconds.
        const reach = 1.85 + 0.07 * Math.sin(t * 0.35 + i * 1.7);
        const tip = project([star.tips[i][0] * reach, star.tips[i][1] * reach, star.tips[i][2] * reach]);
        for (const corner of face) line(1, corners[corner], tip);
        return tip;
      });

      LAYERS.forEach((layer, l) => {
        ctx.lineWidth = layer.width;
        buckets[l].forEach((band, b) => {
          if (!band.length) return;
          const alpha = (0.1 + (0.9 * (b + 0.5)) / BANDS) * layer.strength;
          ctx.strokeStyle = `rgba(${layer.rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          for (let k = 0; k < band.length; k += 4) {
            ctx.moveTo(band[k], band[k + 1]);
            ctx.lineTo(band[k + 2], band[k + 3]);
          }
          ctx.stroke();
        });
      });

      for (const tip of tips) {
        ctx.fillStyle = `rgba(232, 238, 249, ${0.2 + tip.depth * 0.7})`;
        ctx.fillRect(tip.x - 1.25, tip.y - 1.25, 2.5, 2.5);
      }

      // Glow is stacked translucent discs rather than shadowBlur, which is slow in Firefox.
      for (const satellite of satellites) {
        const size = 2 + satellite.depth * 1.5;
        const glow = 0.35 + satellite.depth * 0.65;
        ctx.fillStyle = `rgba(255, 166, 61, ${glow * 0.16})`;
        ctx.beginPath();
        ctx.arc(satellite.x, satellite.y, size * 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 166, 61, ${glow})`;
        ctx.beginPath();
        ctx.arc(satellite.x, satellite.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!still && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      // Relative to the window, not the canvas: measuring the canvas here would force a
      // layout pass on every pointer move.
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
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
    if (!still) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      watcher.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
