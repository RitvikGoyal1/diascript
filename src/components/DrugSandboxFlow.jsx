import React, { useState, useCallback, useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  useNodesState,
  useEdgesState,
  applyNodeChanges,
} from "reactflow";
import "reactflow/dist/style.css";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, AlertCircle, TrendingDown, TrendingUp, Activity, Info } from "lucide-react";
import { DRUG_DATASET } from "../drugDataset";
import { calculateDrugEffects, calculateCombinedEffects } from "../effectsCalculator";
import "./DrugSandboxEnhanced.css";

/**
 * Enhanced Drug Sandbox using React Flow
 * Professional flow diagrams showing drug effects
 */

const nodeStyles = {
  liver: {
    background: "#FDD835",
    color: "#1a1a1a",
    border: "2px solid #F9A825",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 3px 10px rgba(253, 216, 53, 0.3)",
  },
  pancreas: {
    background: "#EC407A",
    color: "white",
    border: "2px solid #D81B60",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 3px 10px rgba(236, 64, 122, 0.3)",
  },
  kidney: {
    background: "#42A5F5",
    color: "white",
    border: "2px solid #1E88E5",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 3px 10px rgba(66, 165, 245, 0.3)",
  },
  gut: {
    background: "#FF7043",
    color: "white",
    border: "2px solid #F4511E",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 3px 10px rgba(255, 112, 67, 0.3)",
  },
  peripheral: {
    background: "#66BB6A",
    color: "white",
    border: "2px solid #43A047",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 3px 10px rgba(102, 187, 106, 0.3)",
  },
  blood: {
    background: "#FFE5E5",
    color: "#B71C1C",
    border: "3px solid #EF5350",
    borderRadius: "50%",
    padding: "24px",
    fontSize: "13px",
    fontWeight: "700",
    boxShadow: "0 4px 16px rgba(239, 83, 80, 0.4)",
    width: 140,
    height: 140,
  },
};

export default function DrugSandboxFlow() {
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [effects, setEffects] = useState(null);
  const [showUnintendedConsequences, setShowUnintendedConsequences] = useState(false);

  const availableDrugs = useMemo(() => Object.values(DRUG_DATASET), []);

  const toggleDrug = useCallback((drugId) => {
    setSelectedDrugs((prev) => {
      // Only allow one drug at a time
      const updated = prev.includes(drugId)
        ? [] // Deselect if already selected
        : [drugId]; // Replace selection with new drug

      if (updated.length === 0) {
        setEffects(null);
      } else {
        const rawEffects = calculateDrugEffects(updated[0]);
        setEffects(normalizeEffects(rawEffects));
      }

      return updated;
    });
  }, []);

  // Normalize effects to match component expectations
  const normalizeEffects = (rawEffects) => {
    if (!rawEffects) return null;

    // Handle combined effects
    if (rawEffects.combined) {
      return {
        glucoseReduction: rawEffects.combined.glucoseEffect || "Unknown",
        weightChange: rawEffects.combined.weightEffect || "Neutral",
        targetOrgans: rawEffects.combined.organTargets || [],
        riskMeters: rawEffects.combined.physiology?.riskMeters || { hypoglycemia: 0, weight: 0, volumeDepletion: 0 },
        organEffects: extractOrganEffects(rawEffects.combined.physiology),
        reasoning: [rawEffects.combined.reasoning || "No reasoning available"],
        tradeoffs: rawEffects.combined.allSideEffects || [],
      };
    }

    // Handle single drug effects
    return {
      glucoseReduction: rawEffects.glucose || "Unknown",
      weightChange: rawEffects.weight || "Neutral",
      targetOrgans: rawEffects.targetOrgans || [],
      riskMeters: rawEffects.physiology?.riskMeters || { hypoglycemia: 0, weight: 0, volumeDepletion: 0 },
      organEffects: extractOrganEffects(rawEffects.physiology),
      reasoning: [rawEffects.reasoning || "No reasoning available"],
      tradeoffs: rawEffects.sideEffects || [],
    };
  };

  // Extract organ effects from physiology data
  const extractOrganEffects = (physiology) => {
    if (!physiology || !physiology.organMods) return {};
    
    const effects = {};
    const organNameMap = {
      'muscle_fat': 'Peripheral Tissue',
      'liver': 'Liver',
      'pancreas': 'Pancreas',
      'kidney': 'Kidney',
      'gut': 'Gut',
      'peripheral': 'Peripheral Tissue'
    };

    Object.entries(physiology.organMods).forEach(([organ, data]) => {
      const mappedName = organNameMap[organ.toLowerCase()] || organ.charAt(0).toUpperCase() + organ.slice(1);
      effects[mappedName] = data.intensity || data.note || "Normal";
    });

    // Add arrow-based effects if organMods is empty or as fallback
    if (physiology.arrowMods) {
      Object.entries(physiology.arrowMods).forEach(([arrow, data]) => {
        if (arrow.includes('hepatic') && !effects['Liver']) effects['Liver'] = data.note;
        if (arrow.includes('pancreatic') && !effects['Pancreas']) effects['Pancreas'] = data.note;
        if (arrow.includes('kidney') || arrow.includes('reab') && !effects['Kidney']) effects['Kidney'] = data.note;
        if (arrow.includes('gut') && !effects['Gut']) effects['Gut'] = data.note;
        if (arrow.includes('tissue') && !effects['Peripheral Tissue']) effects['Peripheral Tissue'] = data.note;
      });
    }

    return effects;
  };

  const resetSelection = useCallback(() => {
    setSelectedDrugs([]);
    setEffects(null);
    setShowUnintendedConsequences(false);
  }, []);

  // Build initial nodes
  const getInitialNodes = useCallback(() => {
    return [
      {
        id: "blood",
        type: "default",
        draggable: true,
        data: {
          label: (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <div>{effects ? "Blood Glucose" : "HIGH Blood"}</div>
              <div style={{ fontSize: "12px" }}>{effects ? "✓ Controlled" : "⚠ Elevated"}</div>
            </div>
          ),
        },
        position: { x: 300, y: 200 },
        style: { ...nodeStyles.blood, background: effects ? "#E8F5E9" : "#FFE5E5", color: effects ? "#1B5E20" : "#B71C1C", border: effects ? "3px solid #66BB6A" : "3px solid #EF5350" },
      },
      {
        id: "liver",
        type: "default",
        draggable: true,
        data: {
          label: (
            <div>
              <div style={{ fontWeight: "700" }}>🔴 Liver</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Liver || "Excess glucose"}</div>
            </div>
          ),
        },
        position: { x: 100, y: 50 },
        style: nodeStyles.liver,
      },
      {
        id: "pancreas",
        type: "default",
        draggable: true,
        data: {
          label: (
            <div>
              <div style={{ fontWeight: "700" }}>🟣 Pancreas</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Pancreas || "Weak insulin"}</div>
            </div>
          ),
        },
        position: { x: 100, y: 200 },
        style: nodeStyles.pancreas,
      },
      {
        id: "kidney",
        type: "default",
        draggable: true,
        data: {
          label: (
            <div>
              <div style={{ fontWeight: "700" }}>🔵 Kidney</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Kidney || "Normal"}</div>
            </div>
          ),
        },
        position: { x: 100, y: 350 },
        style: nodeStyles.kidney,
      },
      {
        id: "gut",
        type: "default",
        draggable: true,
        data: {
          label: (
            <div>
              <div style={{ fontWeight: "700" }}>🟠 Gut</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Gut || "Normal"}</div>
            </div>
          ),
        },
        position: { x: 500, y: 200 },
        style: nodeStyles.gut,
      },
      {
        id: "peripheral",
        type: "default",
        draggable: true,
        data: {
          label: (
            <div>
              <div style={{ fontWeight: "700" }}>🟢 Peripheral</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.["Peripheral Tissue"] || "Low uptake"}</div>
            </div>
          ),
        },
        position: { x: 280, y: 400 },
        style: nodeStyles.peripheral,
      },
    ];
  }, [effects]);

  const [nodes, setNodes, onNodesChange] = useNodesState(getInitialNodes());

  // Update node labels when effects change
  React.useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => {
        let updatedData = { ...node.data };
        let updatedStyle = { ...node.style };

        if (node.id === "blood") {
          updatedData.label = (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <div>{effects ? "Blood Glucose" : "HIGH Blood"}</div>
              <div style={{ fontSize: "12px" }}>{effects ? "✓ Controlled" : "⚠ Elevated"}</div>
            </div>
          );
          updatedStyle = { ...nodeStyles.blood, background: effects ? "#E8F5E9" : "#FFE5E5", color: effects ? "#1B5E20" : "#B71C1C", border: effects ? "3px solid #66BB6A" : "3px solid #EF5350" };
        } else if (node.id === "liver") {
          updatedData.label = (
            <div>
              <div style={{ fontWeight: "700" }}>🔴 Liver</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Liver || "Excess glucose"}</div>
            </div>
          );
        } else if (node.id === "pancreas") {
          updatedData.label = (
            <div>
              <div style={{ fontWeight: "700" }}>🟣 Pancreas</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Pancreas || "Weak insulin"}</div>
            </div>
          );
        } else if (node.id === "kidney") {
          updatedData.label = (
            <div>
              <div style={{ fontWeight: "700" }}>🔵 Kidney</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Kidney || "Normal"}</div>
            </div>
          );
        } else if (node.id === "gut") {
          updatedData.label = (
            <div>
              <div style={{ fontWeight: "700" }}>🟠 Gut</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.Gut || "Normal"}</div>
            </div>
          );
        } else if (node.id === "peripheral") {
          updatedData.label = (
            <div>
              <div style={{ fontWeight: "700" }}>🟢 Peripheral</div>
              <div style={{ fontSize: "11px", marginTop: "4px" }}>{effects?.organEffects?.["Peripheral Tissue"] || "Low uptake"}</div>
            </div>
          );
        }

        return { ...node, data: updatedData, style: updatedStyle };
      })
    );
  }, [effects, setNodes]);

  // Build edges dynamically based on effects
  const dynamicEdges = useMemo(() => {
    if (!effects) {
      return [
        {
          id: "liver-blood",
          source: "liver",
          target: "blood",
          label: "High glucose output ⬆️",
          type: "default",
          animated: true,
          style: { stroke: "#D32F2F", strokeWidth: 4 },
          labelStyle: { fill: "#D32F2F", fontWeight: 600, fontSize: "13px" },
          labelBgStyle: { fill: "white", fillOpacity: 0.9 },
          markerEnd: { type: MarkerType.ArrowClosed, color: "#D32F2F", width: 25, height: 25 },
        },
        {
          id: "pancreas-blood",
          source: "pancreas",
          target: "blood",
          label: "Weak insulin ⬇️",
          type: "default",
          animated: true,
          style: { stroke: "#EC407A", strokeWidth: 3, strokeDasharray: "8,8" },
          labelStyle: { fill: "#EC407A", fontWeight: 600, fontSize: "13px" },
          labelBgStyle: { fill: "white", fillOpacity: 0.9 },
          markerEnd: { type: MarkerType.ArrowClosed, color: "#EC407A", width: 20, height: 20 },
        },
        {
          id: "blood-peripheral",
          source: "blood",
          target: "peripheral",
          label: "Low uptake ⬇️",
          type: "default",
          animated: true,
          style: { stroke: "#66BB6A", strokeWidth: 2 },
          labelStyle: { fill: "#66BB6A", fontWeight: 600, fontSize: "13px" },
          labelBgStyle: { fill: "white", fillOpacity: 0.9 },
          markerEnd: { type: MarkerType.ArrowClosed, color: "#66BB6A", width: 18, height: 18 },
        },
        {
          id: "kidney-blood",
          source: "kidney",
          target: "blood",
          label: "Normal reabsorption",
          type: "default",
          style: { stroke: "#42A5F5", strokeWidth: 2.5 },
          labelStyle: { fill: "#42A5F5", fontWeight: 600, fontSize: "13px" },
          labelBgStyle: { fill: "white", fillOpacity: 0.9 },
          markerEnd: { type: MarkerType.ArrowClosed, color: "#42A5F5", width: 18, height: 18 },
        },
        {
          id: "gut-blood",
          source: "gut",
          target: "blood",
          label: "Normal absorption",
          type: "default",
          style: { stroke: "#FF7043", strokeWidth: 2.5 },
          labelStyle: { fill: "#FF7043", fontWeight: 600, fontSize: "13px" },
          labelBgStyle: { fill: "white", fillOpacity: 0.9 },
          markerEnd: { type: MarkerType.ArrowClosed, color: "#FF7043", width: 18, height: 18 },
        },
      ];
    }

    const dynamicEdges = [];

    // Liver edge
    if (effects.organEffects?.Liver) {
      const isReduced = effects.organEffects.Liver.includes("↓");
      dynamicEdges.push({
        id: "liver-blood",
        source: "liver",
        target: "blood",
        label: effects.organEffects.Liver,
        animated: true,
        style: { stroke: isReduced ? "#16a34a" : "#D32F2F", strokeWidth: isReduced ? 2.5 : 4 },
        labelStyle: { fill: isReduced ? "#16a34a" : "#D32F2F", fontWeight: 600, fontSize: "12px" },
        labelBgStyle: { fill: "white", fillOpacity: 0.9 },
        markerEnd: { type: MarkerType.ArrowClosed, color: isReduced ? "#16a34a" : "#D32F2F", width: 20, height: 20 },
      });
    }

    // Pancreas edge
    if (effects.organEffects?.Pancreas) {
      const isEnhanced = effects.organEffects.Pancreas.includes("↑");
      dynamicEdges.push({
        id: "pancreas-blood",
        source: "pancreas",
        target: "blood",
        label: effects.organEffects.Pancreas,
        animated: true,
        style: { stroke: isEnhanced ? "#3b82f6" : "#EC407A", strokeWidth: isEnhanced ? 3 : 2, strokeDasharray: isEnhanced ? "0" : "6,6" },
        labelStyle: { fill: isEnhanced ? "#3b82f6" : "#EC407A", fontWeight: 600, fontSize: "12px" },
        labelBgStyle: { fill: "white", fillOpacity: 0.9 },
        markerEnd: { type: MarkerType.ArrowClosed, color: isEnhanced ? "#3b82f6" : "#EC407A", width: 18, height: 18 },
      });
    }

    // Kidney edge
    if (effects.organEffects?.Kidney) {
      const isExcretion = effects.organEffects.Kidney.includes("excretion");
      dynamicEdges.push({
        id: "kidney-blood",
        source: "kidney",
        target: "blood",
        label: effects.organEffects.Kidney,
        animated: true,
        style: { stroke: isExcretion ? "#22c55e" : "#42A5F5", strokeWidth: isExcretion ? 3.5 : 2 },
        labelStyle: { fill: isExcretion ? "#22c55e" : "#42A5F5", fontWeight: 600, fontSize: "12px" },
        labelBgStyle: { fill: "white", fillOpacity: 0.9 },
        markerEnd: { type: MarkerType.ArrowClosed, color: isExcretion ? "#22c55e" : "#42A5F5", width: 20, height: 20 },
      });
    }

    // Gut edge
    if (effects.organEffects?.Gut) {
      const isReduced = effects.organEffects.Gut.includes("↓");
      dynamicEdges.push({
        id: "gut-blood",
        source: "gut",
        target: "blood",
        label: effects.organEffects.Gut,
        animated: true,
        style: { stroke: isReduced ? "#f97316" : "#FF7043", strokeWidth: 2.5 },
        labelStyle: { fill: isReduced ? "#f97316" : "#FF7043", fontWeight: 600, fontSize: "12px" },
        labelBgStyle: { fill: "white", fillOpacity: 0.9 },
        markerEnd: { type: MarkerType.ArrowClosed, color: isReduced ? "#f97316" : "#FF7043", width: 18, height: 18 },
      });
    }

    // Peripheral edge
    if (effects.organEffects?.["Peripheral Tissue"]) {
      const isIncreased = effects.organEffects["Peripheral Tissue"].includes("↑");
      dynamicEdges.push({
        id: "blood-peripheral",
        source: "blood",
        target: "peripheral",
        label: effects.organEffects["Peripheral Tissue"],
        animated: true,
        style: { stroke: isIncreased ? "#22c55e" : "#66BB6A", strokeWidth: isIncreased ? 3 : 2 },
        labelStyle: { fill: isIncreased ? "#22c55e" : "#66BB6A", fontWeight: 600, fontSize: "12px" },
        labelBgStyle: { fill: "white", fillOpacity: 0.9 },
        markerEnd: { type: MarkerType.ArrowClosed, color: isIncreased ? "#22c55e" : "#66BB6A", width: 18, height: 18 },
      });
    }

    return dynamicEdges;
  }, [effects]);

  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Update edges when effects change
  React.useEffect(() => {
    setEdges(dynamicEdges);
  }, [dynamicEdges, setEdges]);

  return (
    <div className="drug-sandbox-enhanced">
      {/* Drug Selector Sidebar */}
      <div className="drug-selector-sidebar">
        <h3 className="sidebar-title">
          <Pill size={20} />
          Drug Families
        </h3>
        <p className="sidebar-subtitle">Select one drug to see its effects</p>

        <div className="drug-list">
          {availableDrugs.map((drug) => (
            <motion.button
              key={drug.id}
              type="button"
              className={`drug-button ${selectedDrugs.includes(drug.id) ? "active" : ""}`}
              style={{
                borderColor: drug.color,
                backgroundColor: selectedDrugs.includes(drug.id) ? drug.color : "white",
              }}
              onClick={(e) => {
                e.preventDefault();
                toggleDrug(drug.id);
              }}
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
                  >
                    ✓
                  </motion.div>
                )}
              </div>
              <span className="drug-class">{drug.class}</span>
            </motion.button>
          ))}
        </div>

        <div className="control-buttons">
          <button type="button" className="reset-button" onClick={resetSelection} disabled={selectedDrugs.length === 0}>
            Reset All
          </button>
          <button
            type="button"
            className="toggle-consequences"
            onClick={() => setShowUnintendedConsequences(!showUnintendedConsequences)}
          >
            {showUnintendedConsequences ? "Hide" : "Show"} Trade-offs
          </button>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="visualization-area">
        <div style={{ height: "500px", width: "100%", border: "2px solid #e5e7eb", borderRadius: "12px", background: "#fafafa", marginBottom: "20px" }}>
          <ReactFlow
            key={selectedDrugs.join('-') || 'empty'}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            nodesDraggable={true}
            fitView
            minZoom={0.5}
            maxZoom={1.5}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#d1d5db" gap={16} />
            <Controls />
          </ReactFlow>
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
              <div className="effect-card positive">
                <TrendingDown />
                <div>
                  <h4>Glucose Reduction</h4>
                  <p>{effects.glucoseReduction || "Unknown"}</p>
                </div>
              </div>
              <div className="effect-card">
                <Info />
                <div>
                  <h4>Target Organs</h4>
                  <p>{effects.targetOrgans?.join(", ") || "None"}</p>
                </div>
              </div>
              <div className="effect-card">
                {effects.weightChange?.includes?.("↓") ? <TrendingDown /> : <TrendingUp />}
                <div>
                  <h4>Weight Change</h4>
                  <p>{effects.weightChange || "Unknown"}</p>
                </div>
              </div>
            </div>

            {/* Causal Reasoning */}
            <div className="causal-reasoning">
              <h4>
                <Activity size={18} />
                Causal Chain
              </h4>
              {(effects.reasoning || []).map((step, idx) => (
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

            {/* Trade-offs */}
            {showUnintendedConsequences && effects.tradeoffs?.length > 0 && (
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
            )}
          </motion.div>
        )}

        {/* Placeholder */}
        {!effects && (
          <div className="placeholder-message">
            <Pill size={48} />
            <h3>Select a drug family to see effects</h3>
            <p>Click a drug on the left to observe its physiological changes</p>
          </div>
        )}
      </div>
    </div>
  );
}
