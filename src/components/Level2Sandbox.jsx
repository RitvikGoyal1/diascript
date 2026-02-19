import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Pill, ChevronDown, ChevronRight, AlertTriangle, DollarSign,
  TrendingDown, TrendingUp, Minus, Activity, BookOpen, Table2,
  Zap, Info, CheckCircle, XCircle
} from "lucide-react";
import { DRUG_FAMILIES, QUICK_REFERENCE } from "../level2Dataset";
import "./Level2Sandbox.css";

/**
 * Level 2 — Individual Agents & Prescribing Details
 * Students explore specific drugs within each class:
 * dose, titration, HbA1c reduction, weight, hypo risk,
 * side effects, contraindications, cost, interactions
 */

export default function Level2Sandbox() {
  const [view, setView] = useState("explore"); // "explore" | "table"
  const [activeFamilyId, setActiveFamilyId] = useState("biguanide");
  const [expandedAgent, setExpandedAgent] = useState(null);

  const activeFamily = DRUG_FAMILIES.find((f) => f.id === activeFamilyId);

  return (
    <div className="l2-sandbox">
      {/* Header */}
      <div className="l2-header">
        <div className="l2-header-text">
          <h2 className="l2-title">
            <BookOpen size={28} /> Level 2 — Individual Agents & Prescribing Details
          </h2>
          <p className="l2-subtitle">
            Know each drug within its class: dose, titration, expected HbA1c reduction, weight effect,
            hypoglycemia risk, side effects, cost, and contraindications.
          </p>
        </div>
        <div className="l2-view-toggle">
          <button
            className={`view-btn ${view === "explore" ? "active" : ""}`}
            onClick={() => setView("explore")}
          >
            <BookOpen size={16} /> Explore
          </button>
          <button
            className={`view-btn ${view === "table" ? "active" : ""}`}
            onClick={() => setView("table")}
          >
            <Table2 size={16} /> Quick Reference
          </button>
        </div>
      </div>

      {view === "explore" ? (
        <>
          {/* Family Tabs */}
          <div className="l2-family-tabs">
            {DRUG_FAMILIES.map((family) => (
              <button
                key={family.id}
                className={`family-tab ${activeFamilyId === family.id ? "active" : ""}`}
                style={activeFamilyId === family.id ? { borderColor: family.color, color: family.color, backgroundColor: `${family.color}15` } : {}}
                onClick={() => {
                  setActiveFamilyId(family.id);
                  setExpandedAgent(null);
                }}
              >
                <span className="tab-icon">{family.icon}</span>
                <span>{family.name}</span>
              </button>
            ))}
          </div>

          {/* Class Summary Banner */}
          {activeFamily && (
            <motion.div
              key={activeFamily.id}
              className="family-summary-banner"
              style={{ borderLeftColor: activeFamily.color }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="banner-icon" style={{ color: activeFamily.color }}>{activeFamily.icon}</div>
              <div className="banner-content">
                <h3 style={{ color: activeFamily.color }}>{activeFamily.name}</h3>
                <p>{activeFamily.classSummary}</p>
                {activeFamily.classEffects && (
                  <div className="class-effects-row">
                    {activeFamily.classEffects.hba1cReduction && (
                      <span className="class-effect-chip glucose">
                        <TrendingDown size={13} /> HbA1c {activeFamily.classEffects.hba1cReduction}
                      </span>
                    )}
                    {activeFamily.classEffects.weightEffect && (
                      <span className="class-effect-chip weight">
                        <Activity size={13} /> Weight: {activeFamily.classEffects.weightEffect}
                      </span>
                    )}
                  </div>
                )}
                {activeFamily.classWarnings && activeFamily.classWarnings.length > 0 && (
                  <div className="class-warnings">
                    <span className="warnings-label"><AlertTriangle size={13} /> Class warnings:</span>
                    <ul>
                      {activeFamily.classWarnings.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Agent Cards */}
          <div className="agents-list">
            {activeFamily?.agents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                familyColor={activeFamily.color}
                isExpanded={expandedAgent === agent.id}
                onToggle={() => setExpandedAgent(expandedAgent === agent.id ? null : agent.id)}
              />
            ))}
          </div>
        </>
      ) : (
        /* Quick Reference Table */
        <QuickReferenceTable />
      )}
    </div>
  );
}

/* ── Agent Card ─────────────────────────────────────────── */
function AgentCard({ agent, familyColor, isExpanded, onToggle }) {
  return (
    <motion.div
      className="agent-card"
      style={{ borderTopColor: familyColor }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Card Header — always visible */}
      <button className="agent-header" onClick={onToggle}>
        <div className="agent-header-left">
          <h4 className="agent-name" style={{ color: familyColor }}>{agent.name}</h4>
          {agent.brand && <span className="agent-brand">{agent.brand}</span>}
          <div className="agent-chips">
            <RouteChip route={agent.route} />
            <span className="chip freq">{agent.frequency}</span>
            <CostChip cost={agent.cost} />
            <HypoChip risk={agent.hypoglycemiaRisk} />
          </div>
        </div>
        <div className="agent-header-right">
          <span className="hba1c-badge">HbA1c {agent.hba1cReduction}</span>
          <WeightBadge effect={agent.weightEffect} />
          {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </div>
      </button>

      {/* Expanded Detail */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="agent-details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="details-grid">
              {/* Dosing */}
              <div className="detail-section dosing-section">
                <h5><Pill size={15} /> Dosing & Titration</h5>
                <table className="dosing-table">
                  <tbody>
                    <tr><td className="dt-label">Start</td><td>{agent.dosing.start}</td></tr>
                    <tr><td className="dt-label">Titration</td><td>{agent.dosing.titration}</td></tr>
                    <tr><td className="dt-label">Target</td><td>{agent.dosing.target}</td></tr>
                    <tr><td className="dt-label">Maximum</td><td>{agent.dosing.max}</td></tr>
                  </tbody>
                </table>
              </div>

              {/* Side Effects */}
              <div className="detail-section">
                <h5><AlertTriangle size={15} /> Side Effects</h5>
                <div className="se-block">
                  <div className="se-category common">
                    <span>Common</span>
                    <ul>{agent.sideEffects.common.map((s, i) => <li key={i}>{s}</li>)}</ul>
                  </div>
                  <div className="se-category serious">
                    <span>Serious / Notable</span>
                    <ul>{agent.sideEffects.serious.map((s, i) => <li key={i}>{s}</li>)}</ul>
                  </div>
                </div>
              </div>

              {/* Contraindications */}
              <div className="detail-section">
                <h5><XCircle size={15} /> Contraindications & Cautions</h5>
                <ul className="contra-list">
                  {agent.contraindications.map((c, i) => <li key={i}><XCircle size={12} />{c}</li>)}
                </ul>
              </div>

              {/* Interactions */}
              <div className="detail-section">
                <h5><Zap size={15} /> Key Interactions</h5>
                <ul className="interaction-list">
                  {agent.interactions.map((ia, i) => <li key={i}>{ia}</li>)}
                </ul>
              </div>

              {/* Special Populations */}
              {agent.specialPopulations && (
                <div className="detail-section">
                  <h5><Info size={15} /> Special Populations</h5>
                  <ul className="population-list">
                    {Object.entries(agent.specialPopulations).map(([key, val]) => (
                      <li key={key}><strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {val}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Clinical Pearls */}
              <div className="detail-section pearls-section">
                <h5><CheckCircle size={15} /> Clinical Pearls</h5>
                <ul className="pearl-list">
                  {agent.clinicalPearls.map((p, i) => <li key={i}><CheckCircle size={12} />{p}</li>)}
                </ul>
              </div>
            </div>

            {/* Evidence Highlight */}
            {agent.evidenceHighlight && (
              <div className="evidence-banner">
                <div className="evidence-label"><BookOpen size={14} /> Evidence Highlight</div>
                <p>{agent.evidenceHighlight}</p>
              </div>
            )}

            {/* Standout Feature */}
            {agent.standoutFeature && (
              <div className="standout-banner" style={{ borderColor: familyColor }}>
                <span style={{ color: familyColor }}>★ Best for: {agent.standoutFeature}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── Helper Badge Components ─────────────────────────────── */
function RouteChip({ route }) {
  const isInjection = route.toLowerCase().includes("injection") || route.toLowerCase().includes("subcutaneous");
  return (
    <span className={`chip route ${isInjection ? "injectable" : "oral"}`}>
      {isInjection ? "💉" : "💊"} {route}
    </span>
  );
}

function CostChip({ cost }) {
  const level = cost.toLowerCase().startsWith("very low") ? "very-low"
    : cost.toLowerCase().startsWith("low") ? "low"
    : cost.toLowerCase().startsWith("moderate") ? "moderate"
    : cost.toLowerCase().startsWith("mod") ? "moderate"
    : cost.toLowerCase().startsWith("very high") ? "very-high"
    : "high";
  const label = { "very-low": "💰 Very Low", low: "💰 Low", moderate: "💰 Moderate", high: "💰 High", "very-high": "💰 Very High" }[level];
  return <span className={`chip cost cost-${level}`}>{label}</span>;
}

function HypoChip({ risk }) {
  const level = risk.toLowerCase().startsWith("very low") ? "very-low"
    : risk.toLowerCase().startsWith("low") ? "low"
    : risk.toLowerCase().startsWith("moderate") ? "moderate"
    : risk.toLowerCase().startsWith("high") ? "high"
    : "low";
  const labels = { "very-low": "Hypo: Very Low 🟢", low: "Hypo: Low 🟡", moderate: "Hypo: Moderate 🟠", high: "Hypo: High 🔴" };
  return <span className={`chip hypo hypo-${level}`}>{labels[level]}</span>;
}

function WeightBadge({ effect }) {
  const isDown = effect.includes("↓") || effect.toLowerCase().includes("loss");
  const isUp = effect.includes("↑") || effect.toLowerCase().includes("gain");
  return (
    <span className={`weight-badge ${isDown ? "loss" : isUp ? "gain" : "neutral"}`}>
      {isDown ? <TrendingDown size={13} /> : isUp ? <TrendingUp size={13} /> : <Minus size={13} />}
      {effect}
    </span>
  );
}

/* ── Quick Reference Table ──────────────────────────────── */
function QuickReferenceTable() {
  const [filterClass, setFilterClass] = useState("All");
  const allClasses = ["All", ...new Set(QUICK_REFERENCE.map((r) => r.class))];
  const filtered = filterClass === "All" ? QUICK_REFERENCE : QUICK_REFERENCE.filter((r) => r.class === filterClass);

  return (
    <motion.div className="qr-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="qr-filters">
        {allClasses.map((cls) => (
          <button
            key={cls}
            className={`qr-filter-btn ${filterClass === cls ? "active" : ""}`}
            onClick={() => setFilterClass(cls)}
          >
            {cls}
          </button>
        ))}
      </div>

      <div className="qr-table-wrapper">
        <table className="qr-table">
          <thead>
            <tr>
              <th>Drug</th>
              <th>Class</th>
              <th>Route / Freq</th>
              <th>HbA1c ↓</th>
              <th>Weight</th>
              <th>Hypo Risk</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "row-even" : "row-odd"}>
                <td className="drug-name-cell">{row.drug}</td>
                <td><span className="class-tag">{row.class}</span></td>
                <td>{row.route}<br /><span className="freq-tag">{row.frequency}</span></td>
                <td><span className="glucose-tag">{row.hba1c}</span></td>
                <td><WeightCell val={row.weight} /></td>
                <td><HypoCell val={row.hypoRisk} /></td>
                <td><CostCell val={row.cost} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function WeightCell({ val }) {
  const isDown = val.includes("↓") || val.toLowerCase().includes("loss");
  const isUp = val.includes("↑") || val.toLowerCase().includes("gain");
  return (
    <span className={`table-badge weight-cell ${isDown ? "loss" : isUp ? "gain" : "neutral"}`}>
      {isDown ? "↓" : isUp ? "↑" : "–"} {val}
    </span>
  );
}

function HypoCell({ val }) {
  const isHigh = val.toLowerCase().includes("high");
  const isVeryLow = val.toLowerCase().includes("very low");
  const isLow = val.toLowerCase().includes("low");
  const cls = isHigh ? "high" : isVeryLow ? "very-low" : isLow ? "low" : "moderate";
  return <span className={`table-badge hypo-cell hypo-${cls}`}>{val}</span>;
}

function CostCell({ val }) {
  const isVeryLow = val.toLowerCase().startsWith("very low");
  const isLow = val.toLowerCase().startsWith("low");
  const isVeryHigh = val.toLowerCase().startsWith("very high");
  const isHigh = val.toLowerCase().startsWith("high");
  const cls = isVeryLow ? "very-low" : isLow ? "low" : isVeryHigh ? "very-high" : isHigh ? "high" : "moderate";
  return <span className={`table-badge cost-cell cost-${cls}`}>{val}</span>;
}
