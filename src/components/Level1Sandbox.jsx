import React, { useState } from "react";
import BaselinePhysiology from "./BaselinePhysiology";
import DrugSandbox from "./DrugSandbox";
import "./Level1Sandbox.css";

export default function Level1Sandbox() {
  const [screen, setScreen] = useState("baseline"); // baseline | sandbox | compare

  return (
    <div className="level1-container">
      <div className="level1-header">
        <h1>Level 1 - AI Mechanism Sandbox</h1>
        <p className="level1-subtitle">
          Manipulate drug families and observe real-time physiological effects
        </p>
      </div>

      {/* Screen Navigation */}
      <div className="screen-nav">
        <button
          className={`screen-tab ${screen === "baseline" ? "active" : ""}`}
          onClick={() => setScreen("baseline")}
        >
          <span className="tab-number">1</span>
          <span>Baseline Physiology</span>
        </button>
        <button
          className={`screen-tab ${screen === "sandbox" ? "active" : ""}`}
          onClick={() => setScreen("sandbox")}
        >
          <span className="tab-number">2</span>
          <span>Drug Sandbox</span>
        </button>
        <button
          className={`screen-tab ${screen === "compare" ? "active" : ""}`}
          onClick={() => setScreen("compare")}
        >
          <span className="tab-number">3</span>
          <span>Compare Layers</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="level1-content">
        {screen === "baseline" && (
          <div className="screen-content">
            <BaselinePhysiology />
            <div className="screen-footer">
              <p>
                This is the untreated Type 2 Diabetes state. Observe how the
                liver produces excessive glucose, the pancreas struggles with
                insulin resistance, and peripheral tissues have low glucose
                uptake.
              </p>
              <button className="next-btn" onClick={() => setScreen("sandbox")}>
                Continue to Drug Sandbox →
              </button>
            </div>
          </div>
        )}

        {screen === "sandbox" && (
          <div className="screen-content">
            <DrugSandbox />
            <div className="screen-footer">
              <p>
                Select drug families on the left. Watch how each drug modifies
                physiological pathways. Combine multiple drugs to see
                interactive effects computed from the dataset.
              </p>
            </div>
          </div>
        )}

        {screen === "compare" && (
          <div className="screen-content">
            <ComparisonScreen />
            <div className="screen-footer">
              <p>
                Compare multiple drug combinations side-by-side. See trade-offs
                like hypoglycemia risk vs. glucose control.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ComparisonScreen() {
  return (
    <div className="comparison-container">
      <div className="coming-soon-placeholder">
        <div className="placeholder-icon">⚖️</div>
        <h2>Compare Mechanism Layers</h2>
        <p>Coming soon: Side-by-side comparison of drug combinations</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", marginTop: "1rem" }}>
          This screen will let you overlay multiple drug effects and see
          combined outcomes, contraindications, and trade-offs at a glance.
        </p>
      </div>
    </div>
  );
}
