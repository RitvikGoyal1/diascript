export default function ReasoningLog({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
          Reasoning Log
        </h3>
        <div className="text-center py-6">
          <div className="text-3xl mb-2">🧠</div>
          <p className="text-sm text-slate-400">
            Your clinical reasoning will be tracked here.
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Commit to a choice and submit to begin.
          </p>
        </div>
      </div>
    );
  }

  const CORRECTNESS_STYLES = {
    optimal: {
      bg: "#ecfdf5",
      border: "#16a34a",
      badge: "#16a34a",
      label: "Optimal",
    },
    acceptable: {
      bg: "#e8f4fd",
      border: "#1e6fa5",
      badge: "#1e6fa5",
      label: "Acceptable",
    },
    suboptimal: {
      bg: "#fef9ec",
      border: "#d97706",
      badge: "#d97706",
      label: "Suboptimal",
    },
    contraindicated: {
      bg: "#fff1f1",
      border: "#dc2626",
      badge: "#dc2626",
      label: "Contraindicated",
    },
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
        Reasoning Log
        <span className="ml-auto bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full font-bold">
          {entries.length} / 3
        </span>
      </h3>
      <div className="space-y-4 max-h-[500px] overflow-y-auto scrollbar-thin">
        {entries.map((entry, idx) => {
          const style =
            CORRECTNESS_STYLES[entry.evaluation?.correctnessLevel] ||
            CORRECTNESS_STYLES.acceptable;
          return (
            <div
              key={idx}
              style={{ backgroundColor: style.bg, borderColor: style.border }}
              className="rounded-lg border p-3 slide-in"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    STEP {entry.step}
                  </span>
                  <span className="text-base">→</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {entry.drugName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    {entry.confidence}% confident
                  </span>
                  <span
                    style={{ backgroundColor: style.badge }}
                    className="text-white text-xs px-2 py-0.5 rounded-full font-medium"
                  >
                    {style.label}
                  </span>
                </div>
              </div>

              {/* Feedback */}
              {entry.evaluation && (
                <>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    {entry.evaluation.feedback}
                  </p>

                  {/* Calibration */}
                  {entry.evaluation.calibrationNote && (
                    <div className="bg-white/70 rounded p-2 mb-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Calibration:{" "}
                      </span>
                      <span className="text-xs text-slate-600">
                        {entry.evaluation.calibrationNote}
                      </span>
                    </div>
                  )}

                  {/* Socratic Question */}
                  {entry.evaluation.socraticQuestion && (
                    <div className="border-t border-slate-200/70 pt-2 mt-2">
                      <p className="text-xs text-[#1e6fa5] font-medium italic">
                        💭 {entry.evaluation.socraticQuestion}
                      </p>
                    </div>
                  )}

                  {/* Key Takeaway */}
                  {entry.evaluation.keyTakeaway && (
                    <div className="mt-2 bg-white/80 border border-slate-200 rounded p-2">
                      <span className="text-xs font-bold text-slate-700">
                        Key Takeaway:{" "}
                      </span>
                      <span className="text-xs text-slate-700">
                        {entry.evaluation.keyTakeaway}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
