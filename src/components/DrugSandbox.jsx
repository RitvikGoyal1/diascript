import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  calculateDrugEffects,
  calculateCombinedEffects,
} from "../effectsCalculator";
import { DRUG_DATASET } from "../drugDataset";
import "./DrugSandbox.css";

export default function DrugSandbox() {
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [effects, setEffects] = useState(null);
  const [showReasoning, setShowReasoning] = useState(null);
  const canvasRef = useRef(null);

  // Handle drug toggle
  const toggleDrug = useCallback((drugId) => {
    setSelectedDrugs((prev) => {
      const updated = prev.includes(drugId)
        ? prev.filter((id) => id !== drugId)
        : [...prev, drugId];

      // Calculate effects for the new selection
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
    setShowReasoning(null);
  }, []);

  // Draw physiology visualization
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = "#f0f9ff";
    ctx.fillRect(0, 0, width, height);

    // Draw organs (simplified)
    drawOrgan(ctx, width * 0.7, height * 0.15, 50, "yellow", "Liver");
    drawOrgan(ctx, width * 0.75, height * 0.35, 45, "#ec4899", "Pancreas");
    drawOrgan(ctx, width * 0.65, height * 0.5, 40, "#3b82f6", "Kidney");
    drawOrgan(ctx, width * 0.3, height * 0.5, 45, "#f97316", "Gut");
    drawOrgan(ctx, width * 0.25, height * 0.75, 60, "#22c55e", "Tissue");

    if (effects) {
      // Draw modified arrows based on effects
      const phys = effects.combined
        ? effects.combined.physiology
        : effects.physiology;

      // Dynamic glucose arrow
      const glucoseArrowThickness = Math.max(
        2,
        4 + (phys.arrowMods.tissue_uptake?.totalChange || 0),
      );
      drawDynamicArrow(
        ctx,
        width * 0.65,
        height * 0.5,
        width * 0.25,
        height * 0.75,
        glucoseArrowThickness,
        "#22c55e",
        "Glucose uptake",
      );

      // Hepatic output
      const hepaticArrowThickness = Math.max(
        1,
        6 + (phys.arrowMods.hepatic_output?.totalChange || 0),
      );
      drawDynamicArrow(
        ctx,
        width * 0.7,
        height * 0.22,
        width * 0.65,
        height * 0.5,
        hepaticArrowThickness,
        hepaticArrowThickness > 5 ? "red" : "orange",
        "HGO",
      );

      // Insulin arrow
      const insulinThickness = Math.max(
        1,
        2 + (phys.arrowMods.pancreatic_insulin?.totalChange || 0),
      );
      drawDynamicArrow(
        ctx,
        width * 0.75,
        height * 0.42,
        width * 0.65,
        height * 0.5,
        insulinThickness,
        "blue",
        "Insulin",
      );

      // Display risk meters
      drawRiskMeters(ctx, width, height, phys.riskMeters);
    }
  }, [effects]);

  return (
    <div className="drug-sandbox-container">
      <div className="sandbox-layout">
        {/* Left sidebar - Drug selector */}
        <div className="drug-sidebar">
          <h3>Drug Families</h3>
          <div className="drug-list">
            {Object.values(DRUG_DATASET).map((drug) => (
              <button
                key={drug.id}
                className={`drug-button ${selectedDrugs.includes(drug.id) ? "active" : ""}`}
                onClick={() => toggleDrug(drug.id)}
                style={{
                  backgroundColor: selectedDrugs.includes(drug.id)
                    ? drug.color
                    : drug.bgColor,
                  borderColor: drug.color,
                }}
              >
                <div className="drug-name">{drug.name}</div>
                <div className="drug-class">{drug.class}</div>
                {selectedDrugs.includes(drug.id) && (
                  <div className="drug-check">✓</div>
                )}
              </button>
            ))}
          </div>

          <div className="sidebar-controls">
            <button className="control-btn reset-btn" onClick={resetSelection}>
              ↻ Reset
            </button>
          </div>
        </div>

        {/* Main body - Visualization */}
        <div className="sandbox-main">
          <div className="visualization-section">
            <h3>Physiological Effects</h3>
            <canvas
              ref={canvasRef}
              width={700}
              height={600}
              className="physiology-canvas"
            />
          </div>

          {/* Effects panel */}
          {effects && (
            <div className="effects-panel">
              <h3>
                {selectedDrugs.length === 1
                  ? "Single Drug Effects"
                  : `Combined Effects (${selectedDrugs.length} drugs)`}
              </h3>

              {effects.combined ? (
                // Multiple drugs
                <div className="combined-effects">
                  <div className="effect-row">
                    <span className="effect-label">Glucose Lowering:</span>
                    <span className="effect-value">
                      {effects.combined.glucoseEffect}
                    </span>
                  </div>
                  <div className="effect-row">
                    <span className="effect-label">Weight:</span>
                    <span className="effect-value">
                      {effects.combined.weightEffect}
                    </span>
                  </div>
                  <div className="effect-row">
                    <span className="effect-label">Hypoglycemia Risk:</span>
                    <span
                      className="effect-value"
                      style={{
                        color:
                          effects.combined.riskSummary.hypoglycemiaLevel > 2
                            ? "red"
                            : "green",
                      }}
                    >
                      {getMeterDisplay(
                        effects.combined.riskSummary.hypoglycemiaLevel,
                      )}
                    </span>
                  </div>
                  <div className="effect-row">
                    <span className="effect-label">Volume Depletion Risk:</span>
                    <span
                      className="effect-value"
                      style={{
                        color:
                          effects.combined.riskSummary.volumeDepletionLevel > 2
                            ? "red"
                            : "green",
                      }}
                    >
                      {getMeterDisplay(
                        effects.combined.riskSummary.volumeDepletionLevel,
                      )}
                    </span>
                  </div>

                  <button
                    className="reasoning-btn"
                    onClick={() =>
                      setShowReasoning(
                        showReasoning ? null : effects.combined.reasoning,
                      )
                    }
                  >
                    {showReasoning ? "Hide" : "Show"} Mechanism →
                  </button>
                </div>
              ) : (
                // Single drug
                <div className="single-effects">
                  <div className="effect-row">
                    <span className="effect-label">Mechanism:</span>
                    <span className="effect-value">{effects.mechanism}</span>
                  </div>
                  <div className="effect-row">
                    <span className="effect-label">Glucose Lowering:</span>
                    <span className="effect-value">{effects.glucose}</span>
                  </div>
                  <div className="effect-row">
                    <span className="effect-label">Weight Effect:</span>
                    <span className="effect-value">{effects.weight}</span>
                  </div>

                  <button
                    className="reasoning-btn"
                    onClick={() =>
                      setShowReasoning(showReasoning ? null : effects.reasoning)
                    }
                  >
                    {showReasoning ? "Hide" : "Show"} Causal Logic →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Causal reasoning popup */}
          {showReasoning && (
            <div className="reasoning-popup">
              <div className="reasoning-content">
                <button
                  className="close-btn"
                  onClick={() => setShowReasoning(null)}
                >
                  ✕
                </button>
                <h4>Causal Reasoning</h4>
                <p>{showReasoning}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom info */}
      {selectedDrugs.length === 0 && (
        <div className="empty-state">
          <p>Select drug(s) from the left to see physiological effects</p>
        </div>
      )}
    </div>
  );
}

function drawOrgan(ctx, x, y, radius, color, label) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "rgba(0,0,0,0.8)";
  ctx.font = "bold 11px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x, y);
}

function drawDynamicArrow(
  ctx,
  fromX,
  fromY,
  toX,
  toY,
  thickness,
  color,
  label,
) {
  const headlen = 15;
  const angle = Math.atan2(toY - fromY, toX - fromX);

  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - headlen * Math.cos(angle - Math.PI / 6),
    toY - headlen * Math.sin(angle - Math.PI / 6),
  );
  ctx.lineTo(
    toX - headlen * Math.cos(angle + Math.PI / 6),
    toY - headlen * Math.sin(angle + Math.PI / 6),
  );
  ctx.closePath();
  ctx.fill();

  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2;
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.font = "10px Arial";
  ctx.textAlign = "center";
  ctx.fillText(label, midX, midY - 5);
}

function drawRiskMeters(ctx, width, height, riskMeters) {
  const padding = 20;
  const meterWidth = 150;
  const meterHeight = 20;

  // Hypoglycemia
  drawMeter(
    ctx,
    padding,
    height - 100,
    meterWidth,
    meterHeight,
    riskMeters.hypoglycemia || 0,
    "Hypoglycemia Risk",
  );

  // Volume depletion
  drawMeter(
    ctx,
    padding,
    height - 60,
    meterWidth,
    meterHeight,
    riskMeters.volumeDepletion || 0,
    "Volume Depletion",
  );

  // Weight gain
  drawMeter(
    ctx,
    padding,
    height - 20,
    meterWidth,
    meterHeight,
    Math.max(0, riskMeters.weight || 0),
    "Weight Gain",
  );
}

function drawMeter(ctx, x, y, width, height, value, label) {
  // Background
  ctx.fillStyle = "#ddd";
  ctx.fillRect(x, y, width, height);

  // Meter fill
  const fillColor = value > 3 ? "red" : value > 1.5 ? "orange" : "green";
  ctx.fillStyle = fillColor;
  ctx.fillRect(x, y, (width * value) / 5, height);

  // Border
  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, width, height);

  // Label
  ctx.fillStyle = "rgba(0,0,0,0.7)";
  ctx.font = "11px Arial";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x - 120, y + height / 2);
}

function getMeterDisplay(level) {
  if (level < 1) return "Very Low";
  if (level < 2) return "Low";
  if (level < 3) return "Moderate";
  if (level < 4) return "High";
  return "Very High";
}
