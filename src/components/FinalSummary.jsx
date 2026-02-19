export default function FinalSummary({ summary, patient, onRestart }) {
  if (!summary) return null;

  const {
    illnessScript,
    performanceScore,
    masteryLevel,
    strengthAreas,
    growthAreas,
    scriptTheoryInsight,
  } = summary;

  const scoreColor =
    performanceScore >= 80
      ? "#16a34a"
      : performanceScore >= 60
        ? "#d97706"
        : "#dc2626";

  const masteryColors = {
    Expert: { bg: "#ecfdf5", text: "#15803d", border: "#16a34a" },
    Proficient: { bg: "#e8f4fd", text: "#1e4a6e", border: "#1e6fa5" },
    Developing: { bg: "#fef9ec", text: "#7c4a0c", border: "#d97706" },
    Novice: { bg: "#fff1f1", text: "#7c0c0c", border: "#dc2626" },
  };
  const mc = masteryColors[masteryLevel] || masteryColors.Developing;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scrollbar-thin slide-in">
        {/* Header */}
        <div className="bg-[#1e6fa5] rounded-t-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-70 font-medium">
                DIASCRIPT — CASE COMPLETE
              </div>
              <h2 className="text-2xl font-bold mt-1">
                Illness Script Summary
              </h2>
              <p className="text-sm opacity-80 mt-1">
                {patient.patientId} · {patient.demographics.age}yo{" "}
                {patient.demographics.sex}
              </p>
            </div>
            <div className="text-center">
              <div
                className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center"
                style={{ backgroundColor: `${scoreColor}33` }}
              >
                <span className="text-3xl font-bold">{performanceScore}</span>
              </div>
              <div className="text-xs opacity-70 mt-1">/ 100</div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Mastery Badge */}
          <div
            style={{ backgroundColor: mc.bg, borderColor: mc.border }}
            className="rounded-xl border-2 p-4 flex items-center gap-3"
          >
            <div className="text-3xl">
              {masteryLevel === "Expert"
                ? "🏆"
                : masteryLevel === "Proficient"
                  ? "⭐"
                  : masteryLevel === "Developing"
                    ? "📈"
                    : "🌱"}
            </div>
            <div>
              <div
                style={{ color: mc.text }}
                className="text-xs font-bold uppercase tracking-wider"
              >
                Mastery Level
              </div>
              <div style={{ color: mc.text }} className="text-xl font-bold">
                {masteryLevel}
              </div>
            </div>
          </div>

          {/* Script Theory Insight */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Script Theory Insight
            </div>
            <p className="text-sm text-slate-700 italic">
              {scriptTheoryInsight}
            </p>
          </div>

          {/* Illness Script */}
          <div>
            <h3 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">
              Patient Illness Script
            </h3>
            <div className="space-y-3">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                <div className="text-xs font-bold text-blue-600 mb-1">
                  Patient Prototype
                </div>
                <p className="text-sm text-blue-900">
                  {illnessScript.patientPrototype}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
                <div className="text-xs font-bold text-purple-600 mb-1">
                  Comorbidity Pivot
                </div>
                <p className="text-sm text-purple-900">
                  {illnessScript.keyComorbidityPivot}
                </p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                <div className="text-xs font-bold text-emerald-600 mb-1">
                  SDoH Impact
                </div>
                <p className="text-sm text-emerald-900">
                  {illnessScript.sdohImpact}
                </p>
              </div>
              <div className="bg-[#1e6fa5]/10 rounded-lg p-3 border border-[#1e6fa5]/20">
                <div className="text-xs font-bold text-[#1e6fa5] mb-1">
                  Final Recommendation
                </div>
                <p className="text-sm text-[#1e293b] font-medium">
                  {illnessScript.finalRecommendation}
                </p>
              </div>
            </div>
          </div>

          {/* Strengths and Growth */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                Strengths
              </h3>
              <ul className="space-y-1">
                {(strengthAreas || []).map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2">
                Growth Areas
              </h3>
              <ul className="space-y-1">
                {(growthAreas || []).map((g, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="text-amber-500 mt-0.5">→</span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Restart */}
          <button
            onClick={onRestart}
            className="w-full bg-[#1e6fa5] hover:bg-[#145a87] text-white font-semibold py-3 rounded-xl transition-colors duration-200"
          >
            Start New Case
          </button>
        </div>
      </div>
    </div>
  );
}
