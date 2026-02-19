export default function ConfidenceMeter({ value, onChange, disabled }) {
  const getColor = (v) => {
    if (v <= 33) return "#dc2626";
    if (v <= 66) return "#d97706";
    return "#16a34a";
  };

  const getLabel = (v) => {
    if (v <= 20) return "Very Unsure";
    if (v <= 40) return "Unsure";
    if (v <= 60) return "Somewhat Sure";
    if (v <= 80) return "Confident";
    return "Very Confident";
  };

  const color = getColor(value);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
          Confidence Meter
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium" style={{ color }}>
            {getLabel(value)}
          </span>
          <span
            className="text-sm font-bold px-2 py-0.5 rounded-md"
            style={{ backgroundColor: `${color}15`, color }}
          >
            {value}%
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${value}%`, backgroundColor: color }}
          />
        </div>
        <input
          type="range"
          min={1}
          max={100}
          value={value}
          onChange={(e) => !disabled && onChange(Number(e.target.value))}
          disabled={disabled}
          className="w-full opacity-0 absolute top-0 left-0 h-2 cursor-pointer"
          style={{ zIndex: 10 }}
        />
      </div>

      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>1% — Guessing</span>
        <span className="text-center">Uncertain</span>
        <span>100% — Certain</span>
      </div>

      <p className="text-xs text-slate-400 mt-2 italic">
        Metacognitive calibration: How well does your confidence match your
        accuracy?
      </p>
    </div>
  );
}
