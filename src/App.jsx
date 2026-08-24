import { useMemo, useState } from "react";
import BlochSphere from "./components/BlochSphere";
import GateButton from "./components/GateButton";
import ProbabilityBars from "./components/ProbabilityBars";
import HistoryLog from "./components/HistoryLog";
import StateReadout from "./components/StateReadout";
import { GATES, ket0, applyGate, probabilities, toBloch } from "./lib/quantum";
import { EXPLANATIONS, WELCOME } from "./lib/explanations";

const GATE_ORDER = [
  { key: "H", accent: "teal" },
  { key: "X", accent: "violet" },
  { key: "Y", accent: "violet" },
  { key: "Z", accent: "violet" },
  { key: "S", accent: "teal" },
  { key: "T", accent: "teal" },
];

const MAX_TRAIL = 12;

export default function App() {
  const [state, setState] = useState(ket0());
  const [history, setHistory] = useState([]);
  const [trail, setTrail] = useState([]);
  const [lastGate, setLastGate] = useState(null);

  const bloch = useMemo(() => toBloch(state), [state]);
  const probs = useMemo(() => probabilities(state), [state]);

  const handleApply = (gateKey) => {
    setTrail((t) => [...t, bloch].slice(-MAX_TRAIL));
    setState((s) => applyGate(s, gateKey));
    setHistory((h) => [...h, gateKey]);
    setLastGate(gateKey);
  };

  const handleReset = () => {
    setState(ket0());
    setHistory([]);
    setTrail([]);
    setLastGate(null);
  };

  return (
    <div className="min-h-screen font-body">
      <header className="border-b border-edge">
        <div className="max-w-5xl mx-auto px-5 py-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-teal font-mono mb-1">
              Code for Communities · Quantum Computing
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              QuBit Lab
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Bloch sphere column */}
        <section className="rounded-2xl border border-edge bg-surface/60 p-6 flex flex-col items-center">
          <BlochSphere point={bloch} trail={trail} />
          <p className="mt-4 text-xs text-muted text-center max-w-[240px]">
            The teal arrow is your qubit's current state. Faint dots trace where it's been.
          </p>
        </section>

        {/* Controls + readout column */}
        <section className="flex flex-col gap-5">
          <div className="rounded-2xl border border-edge bg-surface2/40 p-5">
            <h2 className="font-display text-sm uppercase tracking-wide text-muted mb-3">
              Apply a gate
            </h2>
            <div className="flex flex-wrap gap-3">
              {GATE_ORDER.map(({ key, accent }) => (
                <GateButton
                  key={key}
                  gateKey={key}
                  label={GATES[key].label}
                  name={GATES[key].name}
                  accent={accent}
                  onClick={handleApply}
                />
              ))}
            </div>
            <p className="mt-4 text-sm text-ink leading-relaxed min-h-[2.5rem]">
              {lastGate ? EXPLANATIONS[lastGate] : WELCOME}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <StateReadout state={state} bloch={bloch} />
            <div className="rounded-xl border border-edge bg-surface p-4">
              <h3 className="text-xs uppercase tracking-wide text-muted font-display mb-3">
                Measurement odds
              </h3>
              <ProbabilityBars p0={probs.p0} p1={probs.p1} />
            </div>
          </div>

          <HistoryLog history={history} onReset={handleReset} />
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-5 pb-10 pt-2">
        <p className="text-xs text-muted">
          Built with React + Tailwind. No login, no install — runs entirely in your browser.
        </p>
      </footer>
    </div>
  );
}
