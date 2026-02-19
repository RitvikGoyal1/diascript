import React, { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, AlertCircle, TrendingDown, TrendingUp, Activity, Info } from "lucide-react";
import { DRUG_DATASET } from "../drugDataset";
import { calculateDrugEffects, calculateCombinedEffects } from "../effectsCalculator";
import "./DrugSandboxEnhanced.css";

/**
 * Enhanced Drug Sandbox Component
 * Allows dynamic drug manipulation with real-time physiological effects
 * All effects calculated from dataset (AI-powered)
 */

export default function DrugSandboxEnhanced() {
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [effects, setEffects] = useState(null);
  const [showReasoningFor, setShowReasoningFor] = useState(null);
  const [showUnintendedConsequences, setShowUnintendedConsequences] = useState(false);

  // Available drugs from dataset
  const availableDrugs = useMemo(() => Object.values(DRUG_DATASET), []);

  // Toggle drug selection
  const toggleDrug = useCallback((drugId) => {
    setSelectedDrugs((prev) => {
      const updated = prev.includes(drugId)
        ? prev.filter((id) => id !== drugId)
        : [...prev, drugId];

      // Calculate effects based on selection
      if (updated.length === 0) {
        setEffects(null);
      } else if (updated.length === 1) {
        setEffects(calculateDrugEffects(updated[0]));
      } else {
        setEffects(calculateCombinedEffects(updated));
      }

      return updated;
    });
  }, []);

  const resetSelection = useCallback(() => {
    setSelectedDrugs([]);
    setEffects(null);
    setShowReasoningFor(null);
    setShowUnintendedConsequences(false);
  }, []);

  // Get arrow style based on effect magnitude
  const getArrowStyle = (baseThickness, modifier) => {
    const thickness = baseThickness * (1 + modifier);
    const color = modifier > 0 ? "#dc2626" : modifier < 0 ? "#16a34a" : "#64748b";
    return { thickness, color };
  };

  return (
    <div className="drug-sandbox-enhanced">
      {/* Drug Selector Sidebar */}
      <div className="drug-selector-sidebar">
        <h3 className="sidebar-title">
          <Pill size={20} />
          Drug Families
        </h3>
        <p className="sidebar-subtitle">Toggle to add or remove drugs</p>

        <div className="drug-list">
          {availableDrugs.map((drug) => (
            <motion.button
              key={drug.id}
              className={`drug-button ${selectedDrugs.includes(drug.id) ? "active" : ""}`}
              style={{
                borderColor: drug.color,
                backgroundColor: selectedDrugs.includes(drug.id) ? drug.color : "white",
              }}
              onClick={() => toggleDrug(drug.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="drug-button-content">
                <span
                  className="drug-name"
                  style={{
                    color: selectedDrugs.includes(drug.id) ? "white" : drug.color,
                  }}
                >
                  {drug.name}
                </span>
                {selectedDrugs.includes(drug.id) && (
                  <motion.div
                    className="checkmark"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    ✓
                  </motion.div>
                )}
              </div>
              <span className="drug-class">{drug.class}</span>
            </motion.button>
          ))}
        </div>

        {/* Control Buttons */}
        <div className="control-buttons">
          <button className="reset-button" onClick={resetSelection} disabled={selectedDrugs.length === 0}>
            Reset All
          </button>
          <button
            className="toggle-consequences"
            onClick={() => setShowUnintendedConsequences(!showUnintendedConsequences)}
          >
            {showUnintendedConsequences ? "Hide" : "Show"} Trade-offs
          </button>
        </div>
      </div>

      {/* Main Visualization Area */}
      <div className="visualization-area">
        {/* Physiology Schematic */}
        <div className="physiology-schematic">
          <PhysiologyVisualization effects={effects} selectedDrugs={selectedDrugs} />
        </div>

        {/* Risk Meters */}
        <div className="risk-meters">
          <RiskMeter
            label="Hypoglycemia Risk"
            value={effects?.riskMeters?.hypoglycemia || 0}
            color="#dc2626"
            icon="⚠️"
          />
          <RiskMeter
            label="Weight Change"
            value={effects?.riskMeters?.weight || 0}
            color="#3b82f6"
            icon="⚖️"
            bidirectional
          />
          <RiskMeter
            label="Volume Depletion"
            value={effects?.riskMeters?.volumeDepletion || 0}
            color="#f59e0b"
            icon="💧"
          />
        </div>

        {/* Effects Summary */}
        {effects && (
          <motion.div
            className="effects-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>
              <Activity size={20} />
              Physiological Effects
            </h3>
            <div className="effects-grid">
              <EffectCard
                title="Glucose Reduction"
                value={effects.glucoseReduction}
                icon={<TrendingDown />}
                positive={true}
              />
              <EffectCard
                title="Weight Change"
                value={effects.weightChange}
                icon={effects.weightChange.includes("↓") ? <TrendingDown /> : <TrendingUp />}
                positive={effects.weightChange.includes("↓")}
              />
              <EffectCard title="Target Organs" value={effects.targetOrgans.join(", ")} icon={<Info />} />
            </div>

            {/* Causal Reasoning */}
            <CausalReasoning effects={effects} selectedDrugs={selectedDrugs} />

            {/* Unintended Consequences */}
            {showUnintendedConsequences && (
              <UnintendedConsequences effects={effects} selectedDrugs={selectedDrugs} />
            )}
          </motion.div>
        )}

        {/* Placeholder when no drugs selected */}
        {!effects && (
          <div className="placeholder-message">
            <div className="placeholder-icon">
              <Pill size={48} />
            </div>
            <h3>Select drug families to see effects</h3>
            <p>Toggle drugs on the left to observe real-time physiological changes</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* Physiology Visualization Component */
function PhysiologyVisualization({ effects, selectedDrugs }) {
  const organs = [
    { id: "liver", label: "Liver", color: "#FDD835", position: { top: "15%", right: "20%" } },
    { id: "pancreas", label: "Pancreas", color: "#EC407A", position: { top: "35%", right: "20%" } },
    { id: "kidney", label: "Kidney", color: "#42A5F5", position: { top: "55%", right: "20%" } },
    { id: "gut", label: "Gut", color: "#FF7043", position: { top: "35%", left: "20%" } },
    {
      id: "peripheral",
      label: "Peripheral Tissue",
      color: "#66BB6A",
      position: { bottom: "15%", left: "35%" },
    },
  ];

  return (
    <div className="physiology-viz">
      <svg className="physiology-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        {/* Blood glucose indicator */}
        <motion.circle
          cx="50"
          cy="45"
          r="8"
          fill={effects ? "#66BB6A" : "#FF5252"}
          opacity="0.3"
          animate={{
            scale: effects ? [0.9, 1.05, 0.9] : [0.8, 1.1, 0.8],
          }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
        <text x="50" y="47" textAnchor="middle" fontSize="3" fill={effects ? "#166534" : "#B71C1C"} fontWeight="bold">
          Blood
        </text>
        <text x="50" y="50" textAnchor="middle" fontSize="3" fill={effects ? "#166534" : "#B71C1C"} fontWeight="bold">
          Glucose
        </text>

        {/* Dynamic arrows based on effects */}
        {effects && (
          <>
            {/* Liver arrow */}
            {effects.organEffects.Liver && (
              <motion.path
                d="M 68% 20% L 58% 30%"
                stroke={effects.organEffects.Liver.includes("↓") ? "#16a34a" : "#dc2626"}
                strokeWidth={effects.organEffects.Liver.includes("↓↓") ? "0.8" : "1.2"}
                fill="none"
                markerEnd="url(#arrow-liver)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
            )}
            {/* Pancreas arrow */}
            {effects.organEffects.Pancreas && (
              <motion.path
                d="M 68% 40% L 58% 43%"
                stroke={effects.organEffects.Pancreas.includes("↑") ? "#3b82f6" : "#ec407a"}
                strokeWidth="1"
                fill="none"
                strokeDasharray={effects.organEffects.Pancreas.includes("resistance") ? "2,2" : "0"}
                markerEnd="url(#arrow-pancreas)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            )}
            {/* Kidney arrow */}
            {effects.organEffects.Kidney && (
              <motion.path
                d="M 68% 60% L 58% 55%"
                stroke={effects.organEffects.Kidney.includes("excretion") ? "#22c55e" : "#42a5f5"}
                strokeWidth="1.2"
                fill="none"
                markerEnd="url(#arrow-kidney)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              />
            )}
          </>
        )}

        {/* Arrow markers */}
        <defs>
          <marker id="arrow-liver" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
            <polygon points="0 0, 4 2, 0 4" fill="#16a34a" />
          </marker>
          <marker id="arrow-pancreas" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
            <polygon points="0 0, 4 2, 0 4" fill="#3b82f6" />
          </marker>
          <marker id="arrow-kidney" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
            <polygon points="0 0, 4 2, 0 4" fill="#22c55e" />
          </marker>
        </defs>
      </svg>

      {/* Organ blocks */}
      {organs.map((organ) => (
        <motion.div
          key={organ.id}
          className={`organ-block-viz ${effects?.targetOrgans.includes(organ.label) ? "active" : ""}`}
          style={{
            backgroundColor: organ.color,
            ...organ.position,
          }}
          animate={{
            scale: effects?.targetOrgans.includes(organ.label) ? [1, 1.08, 1] : 1,
          }}
          transition={{ repeat: effects?.targetOrgans.includes(organ.label) ? Infinity : 0, duration: 1.5 }}
        >
          <div className="organ-label-viz">{organ.label}</div>
          {effects?.targetOrgans.includes(organ.label) && (
            <motion.div
              className="active-indicator"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              ●
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* Risk Meter Component */
function RiskMeter({ label, value, color, icon, bidirectional = false }) {
  const percentage = bidirectional ? Math.abs(value) * 10 : value * 20;
  const isNegative = bidirectional && value < 0;

  return (
    <div className="risk-meter">
      <div className="risk-meter-header">
        <span className="risk-icon">{icon}</span>
        <span className="risk-label">{label}</span>
      </div>
      <div className="risk-meter-bar">
        <motion.div
          className="risk-meter-fill"
          style={{ backgroundColor: isNegative ? "#16a34a" : color }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentage, 100)}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
      <span className="risk-value">{bidirectional ? (isNegative ? "↓" : "↑") : ""}{Math.abs(value).toFixed(1)}</span>
    </div>
  );
}

/* Effect Card Component */
function EffectCard({ title, value, icon, positive = null }) {
  return (
    <div className={`effect-card ${positive !== null ? (positive ? "positive" : "neutral") : ""}`}>
      <div className="effect-icon">{icon}</div>
      <div className="effect-content">
        <h4>{title}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
}

/* Causal Reasoning Component */
function CausalReasoning({ effects, selectedDrugs }) {
  return (
    <div className="causal-reasoning">
      <h4>
        <Activity size={18} />
        Causal Chain
      </h4>
      {effects.reasoning.map((step, idx) => (
        <motion.div
          key={idx}
          className="reasoning-step"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <span className="step-number">{idx + 1}</span>
          <p>{step}</p>
        </motion.div>
      ))}
    </div>
  );
}

/* Unintended Consequences Component */
function UnintendedConsequences({ effects, selectedDrugs }) {
  if (!effects.tradeoffs || effects.tradeoffs.length === 0) {
    return (
      <div className="unintended-consequences positive">
        <AlertCircle size={20} />
        <p>No significant unintended consequences detected</p>
      </div>
    );
  }

  return (
    <div className="unintended-consequences">
      <h4>
        <AlertCircle size={18} />
        Trade-offs & Unintended Consequences
      </h4>
      {effects.tradeoffs.map((tradeoff, idx) => (
        <motion.div
          key={idx}
          className="tradeoff-item"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: idx * 0.1 }}
        >
          <span className="tradeoff-icon">⚠️</span>
          <p>{tradeoff}</p>
        </motion.div>
      ))}
    </div>
  );
}
