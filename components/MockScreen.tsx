import { useId } from "react";
import type { MockVariant } from "@/lib/projects";

const INK = "#e8eef9";
const DIM = "#7d8597";
const LINE = "#0466c8";
const FILL = "#002855";
const BASE = "#000a1f";

/** Small deterministic generator so the same seed always draws the same picture. */
function rng(seed: number) {
  let s = Math.imul(seed + 1, 2654435761) >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Draw = { r: () => number; accent: string };

function Browser({ r, accent }: Draw) {
  return (
    <g>
      <rect x="70" y="48" width="660" height="404" fill={BASE} stroke={accent} strokeOpacity="0.6" />
      <rect x="70" y="48" width="660" height="34" fill={accent} fillOpacity="0.12" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={88 + i * 16} y="60" width="9" height="9" fill={i ? LINE : accent} />
      ))}
      <rect x="150" y="57" width="300" height="16" fill={FILL} />
      <rect x="100" y="122" width={190 + r() * 110} height="22" fill={INK} />
      <rect x="100" y="154" width={130 + r() * 130} height="22" fill={INK} opacity="0.8" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="100" y={198 + i * 15} width={160 + r() * 110} height="6" fill={DIM} />
      ))}
      <rect x="100" y="256" width="118" height="32" fill={accent} data-pulse />
      <rect x="430" y="112" width="270" height="182" fill={FILL} stroke={LINE} />
      <circle cx={500 + r() * 120} cy={170 + r() * 60} r={30 + r() * 26} fill="none" stroke={accent} strokeWidth="2" />
      <path d={`M430 ${250 + r() * 30} L520 ${200 + r() * 40} L600 ${240 + r() * 30} L700 ${180 + r() * 40}`} fill="none" stroke={accent} strokeWidth="2" pathLength={1} data-draw />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={100 + i * 205} y="322" width="190" height="104" fill={BASE} stroke={LINE} />
          <rect x={114 + i * 205} y="338" width={60 + r() * 70} height="10" fill={i === 1 ? accent : INK} />
          <rect x={114 + i * 205} y="360" width={110 + r() * 50} height="5" fill={DIM} />
          <rect x={114 + i * 205} y="374" width={80 + r() * 70} height="5" fill={DIM} />
        </g>
      ))}
    </g>
  );
}

function Phone({ r, accent }: Draw) {
  const progress = 0.35 + r() * 0.5;
  return (
    <g>
      <rect x="92" y="118" width="170" height="116" fill={BASE} stroke={LINE} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const h = 16 + r() * 60;
        return <rect key={i} x={108 + i * 24} y={216 - h} width="14" height={h} fill={i === 3 ? accent : LINE} />;
      })}
      <rect x="540" y="252" width="170" height="122" fill={BASE} stroke={LINE} />
      <path d={`M554 ${340 - r() * 20} L592 ${310 - r() * 30} L630 ${330 - r() * 30} L668 ${290 - r() * 20} L698 ${300 - r() * 30}`} fill="none" stroke={accent} strokeWidth="2.5" pathLength={1} data-draw />
      <rect x="554" y="266" width={50 + r() * 50} height="8" fill={INK} />

      <rect x="300" y="24" width="200" height="452" rx="26" fill={BASE} stroke={accent} strokeWidth="2" />
      <rect x="372" y="36" width="56" height="8" rx="4" fill={FILL} />
      <rect x="322" y="64" width={70 + r() * 50} height="12" fill={INK} />
      <rect x="322" y="84" width={90 + r() * 40} height="6" fill={DIM} />
      <circle cx="400" cy="172" r="56" fill="none" stroke="#023e7d" strokeWidth="12" />
      <circle cx="400" cy="172" r="56" fill="none" stroke={accent} strokeWidth="12" pathLength={1} strokeDasharray={`${progress} 1`} transform="rotate(-90 400 172)" data-pulse />
      <rect x="378" y="164" width="44" height="16" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="320" y={254 + i * 44} width="160" height="36" fill={FILL} />
          <rect x="330" y={264 + i * 44} width="16" height="16" fill={i === 0 ? accent : LINE} />
          <rect x="356" y={266 + i * 44} width={50 + r() * 60} height="6" fill={INK} />
          <rect x="356" y={277 + i * 44} width={30 + r() * 50} height="4" fill={DIM} />
        </g>
      ))}
      <rect x="366" y="456" width="68" height="5" rx="2.5" fill={DIM} />
    </g>
  );
}

function Chat({ r, accent }: Draw) {
  const nodes = [
    [110, 110],
    [230, 170],
    [120, 250],
    [240, 320],
    [130, 400],
  ];
  const bubbles = [0, 1, 2, 3].map((i) => ({ bot: i % 2 === 0, w: 150 + r() * 120, y: 104 + i * 62 }));
  return (
    <g>
      {nodes.slice(1).map(([x, y], i) => (
        <line key={i} x1={nodes[i][0]} y1={nodes[i][1]} x2={x} y2={y} stroke={LINE} strokeWidth="1.5" strokeDasharray="5 5" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 34} y={y - 18} width="68" height="36" fill={BASE} stroke={i === 2 ? accent : LINE} strokeWidth="1.5" />
          <rect x={x - 22} y={y - 4} width={24 + r() * 20} height="6" fill={i === 2 ? accent : DIM} {...(i === 2 ? { "data-pulse": true } : {})} />
        </g>
      ))}
      <rect x="340" y="40" width="400" height="420" fill={BASE} stroke={accent} strokeOpacity="0.6" />
      <rect x="340" y="40" width="400" height="44" fill={accent} fillOpacity="0.12" />
      <rect x="356" y="52" width="20" height="20" fill={accent} />
      <rect x="388" y="57" width="90" height="10" fill={INK} />
      {bubbles.map((b, i) => (
        <g key={i}>
          <rect x={b.bot ? 360 : 720 - b.w} y={b.y} width={b.w} height="42" fill={b.bot ? accent : FILL} fillOpacity={b.bot ? 0.14 : 1} stroke={b.bot ? accent : LINE} />
          <rect x={(b.bot ? 360 : 720 - b.w) + 14} y={b.y + 12} width={b.w * 0.7} height="6" fill={INK} />
          <rect x={(b.bot ? 360 : 720 - b.w) + 14} y={b.y + 25} width={b.w * 0.4} height="5" fill={DIM} />
        </g>
      ))}
      <rect x="360" y="352" width="76" height="34" fill={accent} fillOpacity="0.14" stroke={accent} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={376 + i * 16} y="365" width="8" height="8" fill={accent} data-blink style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <rect x="356" y="408" width="300" height="36" fill={FILL} />
      <rect x="668" y="408" width="56" height="36" fill={accent} />
    </g>
  );
}

function Dashboard({ r, accent }: Draw) {
  const points = Array.from({ length: 9 }, (_, i) => `${206 + i * 42},${400 - 40 - r() * 150}`).join(" ");
  return (
    <g>
      <rect x="40" y="36" width="720" height="428" fill={BASE} stroke={accent} strokeOpacity="0.6" />
      <rect x="40" y="36" width="132" height="428" fill={FILL} fillOpacity="0.6" />
      <rect x="58" y="56" width="24" height="24" fill={accent} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="58" y={112 + i * 34} width={60 + r() * 40} height="8" fill={i === 1 ? accent : DIM} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={190 + i * 187} y="56" width="172" height="78" fill={BASE} stroke={LINE} />
          <rect x={204 + i * 187} y="70" width={50 + r() * 40} height="6" fill={DIM} />
          <rect x={204 + i * 187} y="90" width={70 + r() * 60} height="20" fill={i === 0 ? accent : INK} />
        </g>
      ))}
      <rect x="190" y="150" width="372" height="290" fill={BASE} stroke={LINE} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="204" y1={210 + i * 50} x2="548" y2={210 + i * 50} stroke={LINE} strokeOpacity="0.35" />
      ))}
      <polyline points={points} fill="none" stroke={accent} strokeWidth="3" pathLength={1} data-draw />
      <rect x="577" y="150" width="172" height="290" fill={BASE} stroke={LINE} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const w = 40 + r() * 100;
        return <rect key={i} x="591" y={172 + i * 42} width={w} height="18" fill={i === 2 ? accent : LINE} {...(i === 2 ? { "data-pulse": true } : {})} />;
      })}
    </g>
  );
}

const VARIANTS = { browser: Browser, phone: Phone, chat: Chat, dashboard: Dashboard };

/** Generated placeholder artwork that stands in for real project screenshots. */
export default function MockScreen({
  variant,
  seed,
  accent = "#5cc8ff",
  label,
}: {
  variant: MockVariant;
  seed: number;
  accent?: string;
  label: string;
}) {
  const id = useId();
  const Art = VARIANTS[variant];
  return (
    <svg className="mock" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${label} (placeholder artwork)`}>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="40%" r="75%">
          <stop offset="0" stopColor={accent} stopOpacity="0.28" />
          <stop offset="1" stopColor="#001233" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke={LINE} strokeOpacity="0.22" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill="#001233" />
      <rect width="800" height="500" fill={`url(#${id}-grid)`} />
      <rect width="800" height="500" fill={`url(#${id}-glow)`} />
      <Art r={rng(seed)} accent={accent} />
    </svg>
  );
}
