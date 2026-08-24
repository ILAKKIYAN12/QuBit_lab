export default function HistoryLog({ history, onReset }) {
  return (
    <div className="rounded-xl border border-edge bg-surface p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs uppercase tracking-wide text-muted font-display">Gate history</h3>
        <button
          onClick={onReset}
          className="text-xs text-muted hover:text-teal transition-colors focus-ring rounded px-1"
        >
          Reset
        </button>
      </div>
      {history.length === 0 ? (
        <p className="text-sm text-muted italic">No gates applied yet — the qubit is resting at |0⟩.</p>
      ) : (
        <ol className="flex flex-wrap gap-2 font-mono text-sm">
          {history.map((g, i) => (
            <li
              key={i}
              className="rounded-md bg-surface2 border border-edge px-2 py-1 text-teal"
            >
              {i + 1}. {g}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
