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

              {/* Pendleton Feedback */}
              {entry.evaluation && (
                <>
                  {/* What Went Well Section */}
                  {entry.evaluation.pendletonFeedback?.whatWentWell && (
                    <div className="mb-3 bg-white/50 rounded-lg p-2.5">
                      <h4 className="text-xs font-bold text-green-700 mb-1.5 flex items-center gap-1">
                        <span>✓</span> What Went Well
                      </h4>
                      <ul className="space-y-1">
                        {entry.evaluation.pendletonFeedback.whatWentWell.map((item, i) => (
                          <li key={i} className="text-xs text-slate-700 leading-relaxed flex gap-2">
                            <span className="text-green-600">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* What Can Improve Section */}
                  {entry.evaluation.pendletonFeedback?.whatCanImprove && (
                    <div className="mb-3 bg-white/50 rounded-lg p-2.5">
                      <h4 className="text-xs font-bold text-amber-700 mb-1.5 flex items-center gap-1">
                        <span>↑</span> What Can Improve
                      </h4>
                      <ul className="space-y-1">
                        {entry.evaluation.pendletonFeedback.whatCanImprove.map((item, i) => (
                          <li key={i} className="text-xs text-slate-700 leading-relaxed flex gap-2">
                            <span className="text-amber-600">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Detailed Rationale (if new format) */}
                  {entry.evaluation.detailedRationale && (
                    <p className="text-xs text-slate-700 leading-relaxed mb-2 bg-white/50 rounded-lg p-2.5">
                      <span className="font-semibold">Rationale:</span> {entry.evaluation.detailedRationale}
                    </p>
                  )}

                  {/* Legacy feedback field (fallback) */}
                  {!entry.evaluation.pendletonFeedback && entry.evaluation.feedback && (
                    <p className="text-xs text-slate-700 leading-relaxed mb-2">
                      {entry.evaluation.feedback}
                    </p>
                  )}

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
