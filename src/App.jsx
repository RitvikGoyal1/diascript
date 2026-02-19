import { useState, useCallback } from "react";
import "./index.css";
import Level1Sandbox from "./components/Level1Sandbox";
import Level2Sandbox from "./components/Level2Sandbox";
import PatientChart from "./components/PatientChart";
import DrugSelector from "./components/DrugSelector";
import ConfidenceMeter from "./components/ConfidenceMeter";
import ReasoningLog from "./components/ReasoningLog";
import EvidenceClips from "./components/EvidenceClips";
import FinalSummary from "./components/FinalSummary";
import StepIndicator from "./components/StepIndicator";
import {
  generatePatientCase,
  evaluateChoice,
  generateFinalSummary,
} from "./geminiService";
import { DRUG_CLASSES, STEP_CONFIG } from "./constants";

const INITIAL_STATE = {
  patient: null,
  currentStep: 1,
  completedSteps: [],
  selectedDrug: null,
  confidence: 50,
  rationale: "",
  reasoningLog: [],
  evidenceClips: [],
  choices: [],
  finalSummary: null,
  loading: false,
  error: null,
  phase: "idle", // idle | active | complete
};

const API_KEY = import.meta.env.VITE_GEMINI_KEY;

export default function App() {
  const apiKey = API_KEY;
  const [currentLevel, setCurrentLevel] = useState(null); // null = home, "level1", "level2", "level3"
  const [state, setState] = useState(INITIAL_STATE);

  const startNewCase = useCallback(async () => {
    setState({ ...INITIAL_STATE, loading: true, phase: "active" });
    try {
      const patient = await generatePatientCase(apiKey);
      setState((s) => ({
        ...s,
        patient,
        loading: false,
        currentStep: 1,
        phase: "active",
      }));
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: `Failed to generate patient: ${err.message}. Check your API key and try again.`,
        phase: "idle",
      }));
    }
  }, [apiKey]);

  const handleSubmitChoice = useCallback(async () => {
    const {
      patient,
      currentStep,
      selectedDrug,
      confidence,
      rationale,
      reasoningLog,
      evidenceClips,
      choices,
    } = state;
    if (!selectedDrug) return;

    const drugObj = DRUG_CLASSES.find((d) => d.id === selectedDrug);
    setState((s) => ({ ...s, loading: true, error: null }));

    try {
      const allChoiceNames = choices.map((c) => c.drugName);
      const evaluation = await evaluateChoice(apiKey, {
        patient,
        step: currentStep,
        selectedDrug: drugObj.name,
        confidence,
        rationale,
        allChoices: allChoiceNames,
      });

      const newEntry = {
        step: currentStep,
        drugId: selectedDrug,
        drugName: drugObj.name,
        confidence,
        rationale,
        evaluation,
      };

      const newChoices = [...choices, { drugName: drugObj.name, confidence, rationale }];
      const newClips = evaluation.evidenceClip
        ? [...evidenceClips, { ...evaluation.evidenceClip, step: currentStep }]
        : evidenceClips;

      const newLog = [...reasoningLog, newEntry];
      const newCompleted = [...state.completedSteps, currentStep];

      if (currentStep === 3) {
        // Generate final summary
        const finalSummary = await generateFinalSummary(apiKey, {
          patient,
          choices: newChoices,
          evaluations: newLog.map((e) => e.evaluation),
        });
        setState((s) => ({
          ...s,
          reasoningLog: newLog,
          evidenceClips: newClips,
          completedSteps: newCompleted,
          choices: newChoices,
          finalSummary,
          loading: false,
          phase: "complete",
        }));
      } else {
        setState((s) => ({
          ...s,
          reasoningLog: newLog,
          evidenceClips: newClips,
          completedSteps: newCompleted,
          choices: newChoices,
          currentStep: currentStep + 1,
          selectedDrug: null,
          confidence: 50,
          rationale: "",
          loading: false,
        }));
      }
    } catch (err) {
      setState((s) => ({
        ...s,
        loading: false,
        error: `Evaluation failed: ${err.message}`,
      }));
    }
  }, [apiKey, state]);

  const handleRestart = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  // Home screen - select level
  if (currentLevel === null) {
    return (
      <div className="min-h-screen bg-linear-to-br from-emerald-50 via-blue-50 to-sky-50">
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#1e6fa5] rounded-xl flex items-center justify-center">
              <span className="text-white text-xs font-black">Ds</span>
            </div>
            <div>
              <span className="font-black text-slate-800 text-lg">
                DiaScript
              </span>
              <span className="ml-2 text-xs text-slate-400 font-medium">
                Type 2 Diabetes Pharmacotherapy
              </span>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-4 md:p-6">
          <div className="text-center mb-12 mt-8">
            <h1 className="text-5xl font-black text-slate-800 mb-3">
              Level Selection
            </h1>
            <p className="text-xl text-slate-600">
              Choose your learning path through T2DM pharmacotherapy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Level 1 */}
            <div className="bg-white rounded-xl border-2 border-emerald-200 shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              <div className="bg-linear-to-r from-emerald-500 to-teal-600 p-6 rounded-t-lg">
                <div className="text-5xl mb-2">🧪</div>
                <h2 className="text-2xl font-black text-white">Level 1</h2>
                <p className="text-emerald-100">AI Mechanism Sandbox</p>
              </div>
              <div className="p-6">
                <p className="text-slate-600 mb-4">
                  Master drug mechanisms interactively. Manipulate drug families
                  in real-time and observe physiological effects computed from
                  our dataset.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Interactive visualizations
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Real-time causal reasoning
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Risk meter tracking
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Dataset-driven effects
                  </div>
                </div>
                <button
                  onClick={() => setCurrentLevel("level1")}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  Enter Level 1 →
                </button>
              </div>
            </div>

            {/* Level 2 */}
            <div className="bg-white rounded-xl border-2 border-blue-200 shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              <div className="bg-linear-to-r from-blue-500 to-sky-600 p-6 rounded-t-lg">
                <div className="text-5xl mb-2">📋</div>
                <h2 className="text-2xl font-black text-white">Level 2</h2>
                <p className="text-blue-100">Therapeutic Matching</p>
              </div>
              <div className="p-6">
                <p className="text-slate-600 mb-4">
                  Learn how to select the right drug for specific comorbidities.
                  Analyze clinical scenarios and optimize therapy.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Drug family deep-dives
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Comorbidity matching
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Dosing &amp; side effects reference
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Quick reference table
                  </div>
                </div>
                <button
                  onClick={() => setCurrentLevel("level2")}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  Enter Level 2 →
                </button>
              </div>
            </div>

            {/* Level 3 */}
            <div className="bg-white rounded-xl border-2 border-purple-200 shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              <div className="bg-linear-to-r from-purple-500 to-pink-600 p-6 rounded-t-lg">
                <div className="text-5xl mb-2">🏥</div>
                <h2 className="text-2xl font-black text-white">Level 3</h2>
                <p className="text-purple-100">Clinical Integration</p>
              </div>
              <div className="p-6">
                <p className="text-slate-600 mb-4">
                  Apply knowledge to realistic patient cases. Make treatment
                  decisions and receive AI-powered Pendleton feedback.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> AI-generated patients
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Progressive complexity
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> Socratic feedback
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span>✓</span> SDoH considerations
                  </div>
                </div>
                <button
                  onClick={() => setCurrentLevel("level3")}
                  className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  Enter Level 3 →
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center bg-blue-50 p-6 rounded-lg border border-blue-200">
            <p className="text-slate-600">
              <strong>Tip:</strong> Start with Level 1 to understand drug
              mechanisms, then progress to Level 3 for clinical application.
            </p>
          </div>
        </main>
      </div>
    );
  }

  // Level 1 - Sandbox
  if (currentLevel === "level1") {
    return (
      <div className="min-h-screen bg-linear-to-br from-emerald-50 via-blue-50 to-sky-50">
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentLevel(null)}
              className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1.5 transition-colors font-semibold"
            >
              ← Back to Levels
            </button>
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-xs font-black">1</span>
            </div>
            <span className="font-black text-slate-800">
              Level 1: Mechanism Sandbox
            </span>
          </div>

        </header>

        <Level1Sandbox />
      </div>
    );
  }

  // Level 2
  if (currentLevel === "level2") {
    return (
      <div className="min-h-screen bg-linear-to-br from-orange-50 via-amber-50 to-yellow-50">
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentLevel(null)}
              className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1.5 transition-colors font-semibold"
            >
              ← Back to Levels
            </button>
            <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-xs font-black">2</span>
            </div>
            <span className="font-black text-slate-800">
              Level 2: Therapeutic Matching
            </span>
          </div>

        </header>

        <Level2Sandbox />
      </div>
    );
  }

  // Level 3 - Patient Simulation
  if (currentLevel === "level3") {
    const {
      patient,
      currentStep,
      completedSteps,
      selectedDrug,
      confidence,
      rationale,
      reasoningLog,
      evidenceClips,
      loading,
      error,
      phase,
      finalSummary,
    } = state;
    const stepCfg = STEP_CONFIG[currentStep - 1];

    return (
      <div className="min-h-screen bg-[#f0f4f8]">
        {/* Top Nav */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentLevel(null)}
              className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1.5 transition-colors font-semibold"
            >
              ← Levels
            </button>
            <div className="w-9 h-9 bg-purple-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-xs font-black">3</span>
            </div>
            <span className="font-black text-slate-800">
              Level 3: Clinical Integration
            </span>
          </div>

          <div className="flex items-center gap-4">
            {patient && phase === "active" && (
              <StepIndicator
                currentStep={currentStep}
                completedSteps={completedSteps}
              />
            )}

            <div className="flex items-center gap-2">
              {phase === "active" || phase === "complete" ? (
                <button
                  onClick={() => {
                    setState(INITIAL_STATE);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-lg transition-colors"
                >
                  New Case
                </button>
              ) : null}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto p-4 md:p-6">
          {/* Idle — Welcome screen */}
          {phase === "idle" && (
            <div className="flex items-center justify-center min-h-[70vh]">
              <div className="text-center max-w-lg slide-in">
                <div className="text-6xl mb-4">🩺</div>
                <h2 className="text-3xl font-black text-slate-800 mb-3">
                  Ready to Reason?
                </h2>
                <p className="text-slate-500 mb-6 leading-relaxed">
                  DiaScript will generate a real T2DM patient with progressive
                  complexity. Choose your drug class at each step — the
                  patient's story unfolds as you commit to decisions.
                </p>
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-sm text-red-700">
                    {error}
                  </div>
                )}
                <div className="flex flex-col gap-3 mb-8">
                  {STEP_CONFIG.map((cfg) => (
                    <div
                      key={cfg.step}
                      style={{
                        backgroundColor: cfg.bgColor,
                        borderColor: cfg.color + "40",
                      }}
                      className="rounded-xl p-3 border flex items-center gap-3"
                    >
                      <span className="text-xl">{cfg.icon}</span>
                      <div className="text-left">
                        <div
                          style={{ color: cfg.color }}
                          className="text-sm font-bold"
                        >
                          {cfg.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {cfg.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setState({
                      ...INITIAL_STATE,
                      loading: true,
                      phase: "active",
                    });
                    generatePatientCase(apiKey)
                      .then((patient) => {
                        setState((s) => ({
                          ...s,
                          patient,
                          loading: false,
                          currentStep: 1,
                          phase: "active",
                        }));
                      })
                      .catch((err) => {
                        setState((s) => ({
                          ...s,
                          loading: false,
                          error: `Failed to generate patient: ${err.message}. Check your API key and try again.`,
                          phase: "idle",
                        }));
                      });
                  }}
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-bold px-8 py-4 rounded-xl transition-colors duration-200 text-base"
                >
                  {loading
                    ? "Generating Patient…"
                    : "Generate New Patient Case"}
                </button>
              </div>
            </div>
          )}

          {/* Loading — generating patient */}
          {phase === "active" && !patient && (
            <div className="flex items-center justify-center min-h-[70vh]">
              <div className="text-center">
                <svg className="animate-spin h-12 w-12 text-purple-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                <p className="text-slate-600 font-semibold text-lg">Generating patient case…</p>
                <p className="text-slate-400 text-sm mt-1">AI is creating a realistic T2DM scenario</p>
              </div>
            </div>
          )}

          {/* Active simulation */}
          {(phase === "active" || phase === "complete") && patient && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
              {/* LEFT: Patient Chart */}
              <div className="lg:col-span-4 space-y-4">
                <PatientChart patient={patient} step={currentStep} />
              </div>

              {/* CENTER: Decision Panel */}
              <div className="lg:col-span-5 space-y-4">
                {/* Step Context Banner */}
                <div
                  style={{
                    backgroundColor: stepCfg.bgColor,
                    borderColor: stepCfg.color + "40",
                  }}
                  className="rounded-xl border p-4"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{stepCfg.icon}</span>
                    <span
                      style={{ color: stepCfg.color }}
                      className="font-bold text-sm"
                    >
                      {stepCfg.title}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {stepCfg.instruction}
                  </p>
                </div>

                {/* Step 3: Follow-Up Labs Card */}
                {currentStep === 3 && patient?.followUpLabs && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-base">🔬</span>
                      <span className="font-bold text-sm text-emerald-800">
                        3-Month Follow-Up Results
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                      <div className="bg-white rounded-lg p-2 border border-emerald-100">
                        <span className="text-slate-400 block">HbA1c</span>
                        <span className="font-bold text-slate-800">
                          {patient.followUpLabs.hba1c}%
                        </span>
                        <span className="text-slate-400 ml-1">(was {patient.initialLabs.hba1c}%)</span>
                      </div>
                      <div className="bg-white rounded-lg p-2 border border-emerald-100">
                        <span className="text-slate-400 block">eGFR</span>
                        <span className="font-bold text-slate-800">
                          {patient.followUpLabs.egfr}
                        </span>
                        <span className="text-slate-400 ml-1">(was {patient.initialLabs.egfr})</span>
                      </div>
                      <div className="bg-white rounded-lg p-2 border border-emerald-100">
                        <span className="text-slate-400 block">Creatinine</span>
                        <span className="font-bold text-slate-800">
                          {patient.followUpLabs.creatinine}
                        </span>
                        <span className="text-slate-400 ml-1">(was {patient.initialLabs.creatinine})</span>
                      </div>
                      <div className="bg-white rounded-lg p-2 border border-emerald-100">
                        <span className="text-slate-400 block">Weight</span>
                        <span className="font-bold text-slate-800">
                          {patient.followUpLabs.weight}
                        </span>
                      </div>
                    </div>
                    {patient.followUpLabs.sideEffectReport && (
                      <p className="text-xs text-emerald-800 bg-white border border-emerald-100 rounded-lg p-2">
                        <span className="font-semibold">Patient reports: </span>
                        {patient.followUpLabs.sideEffectReport}
                      </p>
                    )}
                  </div>
                )}

                {/* Drug Selector */}
                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <DrugSelector
                    selected={selectedDrug}
                    onSelect={(id) =>
                      setState((s) => ({ ...s, selectedDrug: id }))
                    }
                    disabled={loading}
                  />
                </div>

                {/* Rationale Input */}
                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                    Your Clinical Rationale
                  </label>
                  <textarea
                    placeholder="Explain your reasoning — mechanism of action, why this drug fits the patient's profile, comorbidities considered, contraindications ruled out, monitoring plan…"
                    value={rationale}
                    onChange={(e) =>
                      setState((s) => ({ ...s, rationale: e.target.value }))
                    }
                    disabled={loading}
                    rows={4}
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-50 disabled:bg-slate-50"
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    AI will evaluate both your drug choice AND your reasoning.
                  </p>
                </div>

                {/* Confidence Meter */}
                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <ConfidenceMeter
                    value={confidence}
                    onChange={(v) => setState((s) => ({ ...s, confidence: v }))}
                    disabled={loading}
                  />
                </div>

                {/* Submit */}
                <button
                  onClick={() => {
                    if (!selectedDrug) return;

                    const drugObj = DRUG_CLASSES.find(
                      (d) => d.id === selectedDrug,
                    );
                    setState((s) => ({ ...s, loading: true, error: null }));

                    const handleSubmitChoice = async () => {
                      try {
                        const allChoiceNames = state.choices.map(
                          (c) => c.drugName,
                        );
                        const evaluation = await evaluateChoice(apiKey, {
                          patient,
                          step: currentStep,
                          selectedDrug: drugObj.name,
                          confidence,
                          rationale,
                          allChoices: allChoiceNames,
                        });

                        const newEntry = {
                          step: currentStep,
                          drugId: selectedDrug,
                          drugName: drugObj.name,
                          confidence,
                          rationale,
                          evaluation,
                        };

                        const newChoices = [
                          ...state.choices,
                          { drugName: drugObj.name, confidence, rationale },
                        ];
                        const newClips = evaluation.evidenceClip
                          ? [
                              ...state.evidenceClips,
                              { ...evaluation.evidenceClip, step: currentStep },
                            ]
                          : state.evidenceClips;

                        const newLog = [...state.reasoningLog, newEntry];
                        const newCompleted = [
                          ...state.completedSteps,
                          currentStep,
                        ];

                        if (currentStep === 3) {
                          const finalSummary = await generateFinalSummary(
                            apiKey,
                            {
                              patient,
                              choices: newChoices,
                              evaluations: newLog.map((e) => e.evaluation),
                            },
                          );
                          setState((s) => ({
                            ...s,
                            reasoningLog: newLog,
                            evidenceClips: newClips,
                            completedSteps: newCompleted,
                            choices: newChoices,
                            finalSummary,
                            loading: false,
                            phase: "complete",
                          }));
                        } else {
                          setState((s) => ({
                            ...s,
                            reasoningLog: newLog,
                            evidenceClips: newClips,
                            completedSteps: newCompleted,
                            choices: newChoices,
                            currentStep: currentStep + 1,
                            selectedDrug: null,
                            confidence: 50,
                            rationale: "",
                            loading: false,
                          }));
                        }
                      } catch (err) {
                        setState((s) => ({
                          ...s,
                          loading: false,
                          error: `Evaluation failed: ${err.message}`,
                        }));
                      }
                    };

                    handleSubmitChoice();
                  }}
                  disabled={!selectedDrug || loading}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8z"
                        />
                      </svg>
                      Evaluating with Gemini…
                    </>
                  ) : (
                    <>
                      Commit to Choice
                      <span className="text-white/70">→</span>
                    </>
                  )}
                </button>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* Reasoning Log */}
                {reasoningLog.length > 0 && (
                  <ReasoningLog entries={reasoningLog} />
                )}
              </div>

              {/* RIGHT: Evidence Clips */}
              <div className="lg:col-span-3 space-y-4">
                <EvidenceClips clips={evidenceClips} />

                {/* Quick reference card */}
                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Quick Reference
                  </h3>
                  <div className="space-y-2">
                    <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                      <span className="font-semibold">HFrEF:</span> SGLT2i
                      preferred (empagliflozin, dapagliflozin)
                    </div>
                    <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                      <span className="font-semibold">CKD Stage 3+:</span>{" "}
                      SGLT2i (nephroprotective), avoid Metformin if eGFR &lt;30
                    </div>
                    <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                      <span className="font-semibold">ASCVD:</span> GLP-1 RA or
                      SGLT2i (CV outcome trials)
                    </div>
                    <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                      <span className="font-semibold">Cost barrier:</span>{" "}
                      Metformin, SU, TZD preferred
                    </div>
                    <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                      <span className="font-semibold">No cold storage:</span>{" "}
                      Oral agents preferred over insulin/GLP-1 RA
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 italic">
                    ADA/EASD 2022 Consensus · Table 1 & 9.3
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Final Summary Modal */}
        {finalSummary && (
          <FinalSummary
            summary={finalSummary}
            patient={patient}
            onRestart={() => {
              setState(INITIAL_STATE);
            }}
          />
        )}
      </div>
    );
  }
}
