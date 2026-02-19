const URGENCY_STYLES = {
  info: {
    bg: "#e8f4fd",
    border: "#1e6fa5",
    icon: "📋",
    text: "#1e4a6e",
    badge: "#1e6fa5",
  },
  warning: {
    bg: "#fef9ec",
    border: "#d97706",
    icon: "⚠️",
    text: "#7c4a0c",
    badge: "#d97706",
  },
  critical: {
    bg: "#fff1f1",
    border: "#dc2626",
    icon: "🚨",
    text: "#7c0c0c",
    badge: "#dc2626",
  },
};

export default function EvidenceClips({ clips }) {
  if (!clips || clips.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
          Evidence Clips
        </h3>
        <div className="text-center py-6">
          <div className="text-3xl mb-2">📚</div>
          <p className="text-sm text-slate-400">
            Evidence clips will appear here after each submission.
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Powered by ADA/EASD 2022 Consensus
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
        Evidence Clips
        <span className="ml-auto bg-[#e8f4fd] text-[#1e6fa5] text-xs px-2 py-0.5 rounded-full font-bold">
          {clips.length}
        </span>
      </h3>
      <div className="space-y-3 max-h-80 overflow-y-auto scrollbar-thin">
        {clips.map((clip, idx) => {
          const style = URGENCY_STYLES[clip.urgency] || URGENCY_STYLES.info;
          return (
            <div
              key={idx}
              style={{ backgroundColor: style.bg, borderColor: style.border }}
              className="rounded-lg border-l-4 p-3 slide-in"
            >
              <div className="flex items-start gap-2 mb-1">
                <span className="text-base">{style.icon}</span>
                <div>
                  <div
                    style={{ color: style.badge }}
                    className="text-xs font-bold uppercase tracking-wide"
                  >
                    {clip.title}
                  </div>
                </div>
                <span
                  style={{ backgroundColor: style.badge }}
                  className="ml-auto text-white text-xs px-1.5 py-0.5 rounded font-medium"
                >
                  Step {clip.step}
                </span>
              </div>
              <p
                style={{ color: style.text }}
                className="text-xs leading-relaxed mt-1"
              >
                {clip.content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
