import { useState } from "react";

export const DEMO_KEY = "__DEMO__";

export default function ApiKeySetup({ onKeySubmit }) {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!key.trim().startsWith("AIza")) {
      setError('Please enter a valid Gemini API key (starts with "AIza...")');
      return;
    }
    onKeySubmit(key.trim());
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 slide-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1e6fa5] rounded-2xl mb-4">
            <span className="text-white text-2xl font-black">Ds</span>
          </div>
          <h1 className="text-3xl font-black text-slate-800">DiaScript</h1>
          <p className="text-slate-500 mt-2 text-sm">
            Adaptive Clinical Reasoning Simulator
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Type 2 Diabetes Pharmacotherapy · ADA/EASD 2022
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {[
            "Script Theory",
            "Progressive Disclosure",
            "SDoH Integration",
            "Socratic Feedback",
          ].map((f) => (
            <span
              key={f}
              className="text-xs bg-[#e8f4fd] text-[#1e6fa5] px-3 py-1 rounded-full font-medium"
            >
              {f}
            </span>
          ))}
        </div>

        {/* API Key Form */}
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Google Gemini API Key
          </label>
          <input
            type="password"
            value={key}
            onChange={(e) => {
              setKey(e.target.value);
              setError("");
            }}
            placeholder="AIza..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e6fa5] focus:border-transparent transition-all"
          />
          {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

          <div className="bg-[#e8f4fd] rounded-xl p-3 mt-4 text-xs text-[#1e4a6e]">
            <strong>Free tier available.</strong> Get your key at{" "}
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              Google AI Studio
            </a>
            . Gemini 1.5 Flash is used (1M token context, free within rate
            limits).
          </div>

          <button
            type="submit"
            className="w-full mt-5 bg-[#1e6fa5] hover:bg-[#145a87] text-white font-bold py-3.5 rounded-xl transition-colors duration-200 text-sm"
          >
            Enter DiaScript
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-slate-400">or</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onKeySubmit(DEMO_KEY)}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl transition-colors duration-200 text-sm flex items-center justify-center gap-2"
          >
            <span>🧪</span> Try Demo Mode
            <span className="text-xs font-normal text-slate-500">(no API key needed)</span>
          </button>
        </form>

        {/* How it works */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            How It Works
          </p>
          <div className="space-y-2">
            {[
              ["👤", "Step 1 — Evaluate initial presentation & labs"],
              ["🫀", "Step 2 — Comorbidities revealed, pivot your choice"],
              [
                "🏘️",
                "Step 3 — SDoH barriers revealed, prescribe realistically",
              ],
            ].map(([icon, text]) => (
              <div
                key={text}
                className="flex items-start gap-2 text-xs text-slate-600"
              >
                <span>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
