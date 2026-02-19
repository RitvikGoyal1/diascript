import React, { useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { Activity, AlertTriangle } from "lucide-react";
import "./BaselinePhysiology.css";

/**
 * Enhanced Baseline Physiology using React Flow
 * Shows untreated T2DM state with professional flow diagram
 */

// Custom node styles
const nodeStyles = {
  liver: {
    background: "#FDD835",
    color: "#1a1a1a",
    border: "2px solid #F9A825",
    borderRadius: "12px",
    padding: "20px",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(253, 216, 53, 0.3)",
    width: 160,
  },
  pancreas: {
    background: "#EC407A",
    color: "white",
    border: "2px solid #D81B60",
    borderRadius: "12px",
    padding: "20px",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(236, 64, 122, 0.3)",
    width: 160,
  },
  kidney: {
    background: "#42A5F5",
    color: "white",
    border: "2px solid #1E88E5",
    borderRadius: "12px",
    padding: "20px",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(66, 165, 245, 0.3)",
    width: 160,
  },
  gut: {
    background: "#FF7043",
    color: "white",
    border: "2px solid #F4511E",
    borderRadius: "12px",
    padding: "20px",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(255, 112, 67, 0.3)",
    width: 160,
  },
  peripheral: {
    background: "#66BB6A",
    color: "white",
    border: "2px solid #43A047",
    borderRadius: "12px",
    padding: "20px",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(102, 187, 106, 0.3)",
    width: 160,
  },
  blood: {
    background: "#FFE5E5",
    color: "#B71C1C",
    border: "3px solid #EF5350",
    borderRadius: "50%",
    padding: "30px",
    fontSize: "14px",
    fontWeight: "700",
    boxShadow: "0 6px 20px rgba(239, 83, 80, 0.4)",
    width: 180,
    height: 180,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
};

const initialNodes = [
  {
    id: "blood",
    type: "default",
    data: { 
      label: (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <AlertTriangle size={28} />
          <div>HIGH BLOOD</div>
          <div>GLUCOSE</div>
          <div style={{ fontSize: "12px", marginTop: "4px" }}>Central Problem</div>
        </div>
      ) 
    },
    position: { x: 400, y: 250 },
    style: nodeStyles.blood,
  },
  {
    id: "liver",
    type: "default",
    data: { 
      label: (
        <div>
          <div style={{ fontWeight: "700", marginBottom: "6px" }}>🔴 Liver</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Excess glucose output</div>
        </div>
      )
    },
    position: { x: 150, y: 50 },
    style: nodeStyles.liver,
  },
  {
    id: "pancreas",
    type: "default",
    data: { 
      label: (
        <div>
          <div style={{ fontWeight: "700", marginBottom: "6px" }}>🟣 Pancreas</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Weak insulin signal</div>
        </div>
      )
    },
    position: { x: 150, y: 250 },
    style: nodeStyles.pancreas,
  },
  {
    id: "kidney",
    type: "default",
    data: { 
      label: (
        <div>
          <div style={{ fontWeight: "700", marginBottom: "6px" }}>🔵 Kidney</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Normal reabsorption</div>
        </div>
      )
    },
    position: { x: 150, y: 450 },
    style: nodeStyles.kidney,
  },
  {
    id: "gut",
    type: "default",
    data: { 
      label: (
        <div>
          <div style={{ fontWeight: "700", marginBottom: "6px" }}>🟠 Gut</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Normal absorption</div>
        </div>
      )
    },
    position: { x: 650, y: 250 },
    style: nodeStyles.gut,
  },
  {
    id: "peripheral",
    type: "default",
    data: { 
      label: (
        <div>
          <div style={{ fontWeight: "700", marginBottom: "6px" }}>🟢 Peripheral Tissue</div>
          <div style={{ fontSize: "12px", opacity: 0.9 }}>Low glucose uptake</div>
        </div>
      )
    },
    position: { x: 375, y: 520 },
    style: nodeStyles.peripheral,
  },
];

const initialEdges = [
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

export default function BaselinePhysiologyEnhanced() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="baseline-enhanced-container">
      {/* Header */}
      <div className="baseline-header">
        <h2 className="baseline-title">
          <Activity className="inline-block mr-2" size={28} />
          Baseline Type 2 Diabetes Physiology
        </h2>
        <p className="baseline-subtitle">
          Untreated T2DM: High hepatic glucose output + insulin resistance → elevated blood glucose
        </p>
      </div>

      {/* React Flow Diagram */}
      <div style={{ height: "600px", width: "100%", border: "2px solid #e5e7eb", borderRadius: "12px", background: "#fafafa" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          attributionPosition="bottom-left"
          minZoom={0.5}
          maxZoom={1.5}
        >
          <Background color="#d1d5db" gap={16} />
          <Controls />
        </ReactFlow>
      </div>

      {/* Legend */}
      <div className="legend-container" style={{ marginTop: "24px" }}>
        <h3 className="legend-title">Understanding the Diagram</h3>
        <div className="explanation-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px", marginTop: "16px" }}>
          <div className="explanation-card" style={{ padding: "16px", background: "white", borderRadius: "8px", border: "1px solid #e5e7eb" }}>
            <h4 style={{ color: "#D32F2F", fontWeight: "700", marginBottom: "8px" }}>🔴 Liver - High Glucose Output</h4>
            <p style={{ fontSize: "14px", color: "#4b5563" }}>
              Excessive glucose production due to lack of insulin suppression (thick red animated arrow)
            </p>
          </div>
          <div className="explanation-card" style={{ padding: "16px", background: "white", borderRadius: "8px", border: "1px solid #e5e7eb" }}>
            <h4 style={{ color: "#EC407A", fontWeight: "700", marginBottom: "8px" }}>🟣 Pancreas - Weak Insulin</h4>
            <p style={{ fontSize: "14px", color: "#4b5563" }}>
              Insulin resistance means weak signaling (dashed pink animated arrow)
            </p>
          </div>
          <div className="explanation-card" style={{ padding: "16px", background: "white", borderRadius: "8px", border: "1px solid #e5e7eb" }}>
            <h4 style={{ color: "#66BB6A", fontWeight: "700", marginBottom: "8px" }}>🟢 Peripheral Tissue - Low Uptake</h4>
            <p style={{ fontSize: "14px", color: "#4b5563" }}>
              Muscles and fat cells take up very little glucose (thin green arrow)
            </p>
          </div>
          <div className="explanation-card" style={{ padding: "16px", background: "white", borderRadius: "8px", border: "1px solid #e5e7eb" }}>
            <h4 style={{ color: "#42A5F5", fontWeight: "700", marginBottom: "8px" }}>🔵 Kidney - Normal Function</h4>
            <p style={{ fontSize: "14px", color: "#4b5563" }}>
              Normal glucose reabsorption (in T2DM, kidneys reabsorb glucose back)
            </p>
          </div>
          <div className="explanation-card" style={{ padding: "16px", background: "white", borderRadius: "8px", border: "1px solid #e5e7eb" }}>
            <h4 style={{ color: "#FF7043", fontWeight: "700", marginBottom: "8px" }}>🟠 Gut - Normal Absorption</h4>
            <p style={{ fontSize: "14px", color: "#4b5563" }}>
              Normal nutrient absorption from food
            </p>
          </div>
          <div className="explanation-card" style={{ padding: "16px", background: "#FFE5E5", borderRadius: "8px", border: "2px solid #EF5350" }}>
            <h4 style={{ color: "#B71C1C", fontWeight: "700", marginBottom: "8px" }}>⚠️ Result: Chronic Hyperglycemia</h4>
            <p style={{ fontSize: "14px", color: "#B71C1C", fontWeight: "600" }}>
              Blood glucose remains chronically elevated, causing T2DM symptoms
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
