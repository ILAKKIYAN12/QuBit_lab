export default function ProbabilityBars({ p0, p1 }) {
  const pct0 = Math.round(p0 * 100);
  const pct1 = Math.round(p1 * 100);
  return (
    <div className="space-y-3">
      <Row label="0" pct={pct0} color="bg-teal" />
      <Row label="1" pct={pct1} color="bg-violet" />
    </div>
  );
}

function Row({ label, pct, color }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-mono text-muted mb-1">
        <span>P(|{label}⟩)</span>
        <span className="text-ink">{pct}%</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-surface2 overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
