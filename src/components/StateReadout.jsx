import { formatComplex } from "../lib/quantum";

export default function StateReadout({ state, bloch }) {
  return (
    <div className="rounded-xl border border-edge bg-surface p-4 font-mono text-sm">
      <h3 className="text-xs uppercase tracking-wide text-muted font-display mb-2 not-italic">
        State vector
      </h3>
      <p className="text-ink text-base mb-3">
        |ψ⟩ = ({formatComplex(state.a)})|0⟩ + ({formatComplex(state.b)})|1⟩
      </p>
      <div className="grid grid-cols-3 gap-2 text-xs text-muted">
        <div>
          <div className="text-teal">θ</div>
          <div className="text-ink">{bloch.theta.toFixed(2)} rad</div>
        </div>
        <div>
          <div className="text-teal">φ</div>
          <div className="text-ink">{bloch.phi.toFixed(2)} rad</div>
        </div>
        <div>
          <div className="text-teal">(x, y, z)</div>
          <div className="text-ink">
            {bloch.x.toFixed(2)}, {bloch.y.toFixed(2)}, {bloch.z.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
