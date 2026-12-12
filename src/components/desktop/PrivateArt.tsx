import type { ReactElement } from "react";

// Drawn plates for the two private projects, which have no public screens.
const INK = "#15161a";

function Scoutline({ accent }: { accent: string }) {
  const pins = [
    { x: 92, y: 96, s: 0.9 },
    { x: 230, y: 70, s: 0.4 },
    { x: 318, y: 132, s: 0.75 },
    { x: 150, y: 190, s: 0.3 },
    { x: 270, y: 220, s: 0.95 },
    { x: 78, y: 262, s: 0.6 },
    { x: 196, y: 300, s: 0.5 },
    { x: 334, y: 296, s: 0.85 },
  ];
  const hot = pins.filter((p) => p.s > 0.7);
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={`v${i}`} x1={40 + i * 46} y1={40} x2={40 + i * 46} y2={340} stroke={INK} strokeWidth={0.6} opacity={0.18} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`h${i}`} x1={40} y1={40 + i * 50} x2={360} y2={40 + i * 50} stroke={INK} strokeWidth={0.6} opacity={0.18} />
      ))}
      {pins.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={4 + p.s * 8}
          fill={p.s > 0.7 ? accent : "none"}
          stroke={p.s > 0.7 ? accent : INK}
          strokeWidth={1.5}
          className={p.s > 0.7 ? "art-pulse" : undefined}
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      <line x1={30} y1={190} x2={370} y2={190} stroke={accent} strokeWidth={3} opacity={0.35} className="art-scan" />
      {hot.map((p, i) => (
        <g key={`bar${i}`}>
          <rect x={40} y={378 + i * 24} width={320} height={14} rx={3} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={1.2} />
          <rect x={40} y={378 + i * 24} width={320 * p.s} height={14} rx={3} fill={accent} />
        </g>
      ))}
    </>
  );
}

function Multibagger({ accent }: { accent: string }) {
  const candles: ReactElement[] = [];
  const filled = new Set([3, 6, 9, 11]);
  for (let i = 0; i < 12; i++) {
    const x = 45 + i * 27;
    const top = 415 - i * 20;
    const on = filled.has(i);
    candles.push(
      <g key={i}>
        <line x1={x} y1={top - 16} x2={x} y2={top + 38} stroke={INK} strokeWidth={1.5} />
        <rect x={x - 7} y={top} width={14} height={26} rx={2} fill={on ? accent : "#f3f2ee"} stroke={on ? accent : INK} strokeWidth={1.5} />
      </g>,
    );
  }
  return (
    <>
      <line x1={40} y1={455} x2={355} y2={235} stroke={INK} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="6 6" className="art-march" />
      <line x1={40} y1={190} x2={360} y2={190} stroke={INK} strokeOpacity={0.3} strokeWidth={1.2} />
      {candles}
    </>
  );
}

const plates: Record<string, (p: { accent: string }) => ReactElement> = {
  scoutline: Scoutline,
  multibagger: Multibagger,
};

export function PrivateArt({ id, accent, label }: { id: string; accent: string; label: string }) {
  const Plate = plates[id];
  if (!Plate) return null;
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label} className="private-art">
      <Plate accent={accent} />
    </svg>
  );
}
