import { useMemo } from "react";

// Stylized orthographic projection of the Bloch sphere.
// Bloch axes: z = vertical (|0> at top, |1> at bottom), x = toward viewer, y = screen-right.
const TILT = 0.42; // radians, fixed viewing tilt

function project(x, y, z, R) {
  const xr = x * Math.cos(TILT) - z * Math.sin(TILT);
  const zr = x * Math.sin(TILT) + z * Math.cos(TILT);
  return { sx: y * R, sy: -zr * R, front: xr };
}

export default function BlochSphere({ point, trail }) {
  const size = 300;
  const R = 108;
  const cx = size / 2;
  const cy = size / 2;

  const tip = useMemo(() => project(point.x, point.y, point.z, R), [point]);

  const equatorPoints = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const p = project(Math.cos(a), Math.sin(a), 0, R);
      pts.push(p);
    }
    return pts;
  }, []);

  const meridianPoints = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const p = project(Math.sin(a), 0, Math.cos(a), R);
      pts.push(p);
    }
    return pts;
  }, []);

  const toPath = (pts) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${cx + p.sx} ${cy + p.sy}`).join(" ") + " Z";

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-full max-w-[320px] mx-auto"
      role="img"
      aria-label="Bloch sphere showing the current qubit state"
    >
      <defs>
        <radialGradient id="sphereFill" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#1A2344" />
          <stop offset="100%" stopColor="#0B0E1A" />
        </radialGradient>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* sphere body */}
      <circle cx={cx} cy={cy} r={R} fill="url(#sphereFill)" stroke="#2A3563" strokeWidth="1" />

      {/* meridian (front-back great circle) */}
      <path d={toPath(meridianPoints)} fill="none" stroke="#2A3563" strokeWidth="1" strokeDasharray="3 4" opacity="0.8" />

      {/* equator */}
      <path d={toPath(equatorPoints)} fill="none" stroke="#2A3563" strokeWidth="1" strokeDasharray="3 4" opacity="0.8" />

      {/* z axis */}
      <line x1={cx} y1={cy - R - 10} x2={cx} y2={cy + R + 10} stroke="#3B4676" strokeWidth="1" />
      <text x={cx + 6} y={cy - R - 12} fill="#8892B0" fontSize="11" fontFamily="JetBrains Mono, monospace">|0⟩</text>
      <text x={cx + 6} y={cy + R + 20} fill="#8892B0" fontSize="11" fontFamily="JetBrains Mono, monospace">|1⟩</text>

      {/* trail: faint history of previous state tips */}
      {trail.map((t, i) => {
        const p = project(t.x, t.y, t.z, R);
        const age = (i + 1) / trail.length;
        return (
          <circle
            key={i}
            cx={cx + p.sx}
            cy={cy + p.sy}
            r={2.5}
            fill="#5EEAD4"
            opacity={0.12 + age * 0.28}
          />
        );
      })}

      {/* vector from center to tip */}
      <line
        x1={cx}
        y1={cy}
        x2={cx + tip.sx}
        y2={cy + tip.sy}
        stroke="#5EEAD4"
        strokeWidth="2"
        filter="url(#glow)"
      />
      <circle cx={cx + tip.sx} cy={cy + tip.sy} r="6" fill="#5EEAD4" filter="url(#glow)" />
      <circle cx={cx} cy={cy} r="2.5" fill="#8892B0" />
    </svg>
  );
}
