export default function GateButton({ gateKey, label, name, onClick, accent = "teal" }) {
  const accentClasses =
    accent === "violet"
      ? "hover:border-violet hover:shadow-glowViolet hover:text-violet"
      : "hover:border-teal hover:shadow-glow hover:text-teal";

  return (
    <button
      onClick={() => onClick(gateKey)}
      className={`group relative flex flex-col items-center justify-center gap-1 rounded-xl border border-edge bg-surface px-4 py-3 min-w-[72px] transition-all duration-150 focus-ring ${accentClasses}`}
      title={name}
    >
      <span className="font-mono text-lg font-bold text-ink">{label}</span>
      <span className="text-[10px] uppercase tracking-wide text-muted group-hover:text-inherit">
        {name.split(" ")[0]}
      </span>
    </button>
  );
}
