import React, { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { Layers, X } from "lucide-react";
import { DRUG_DATASET } from "../drugDataset";
import { calculateDrugEffects } from "../effectsCalculator";
import "./ComparisonScreen.css";

/**
 * Comparison Screen Component
 * Allows side-by-side comparison of multiple drugs in table format
 * Shows mechanism, effects, side effects, and more
 */

export default function ComparisonScreen() {
  const [selectedDrugs, setSelectedDrugs] = useState([]);

  const availableDrugs = useMemo(() => Object.values(DRUG_DATASET), []);

  // Toggle drug selection
  const toggleDrug = useCallback((drugId) => {
    setSelectedDrugs((prev) => {
      if (prev.includes(drugId)) {
        return prev.filter((id) => id !== drugId);
      } else {
        if (prev.length >= 4) {
          return prev; // Limit to 4 drugs for comparison
        }
        return [...prev, drugId];
      }
    });
  }, []);

  // Get drug details with calculated effects
  const selectedDrugDetails = useMemo(() => {
    return selectedDrugs.map((drugId) => {
      const drug = availableDrugs.find((d) => d.id === drugId);
      const effects = calculateDrugEffects(drugId);
      return { drug, effects };
    });
  }, [selectedDrugs, availableDrugs]);

  return (
    <div className="comparison-screen">
      <div className="comparison-header">
        <div>
          <h2 className="comparison-title">
            <Layers size={28} />
            Compare Mechanism Layers
          </h2>
          <p className="comparison-subtitle">
            Select drugs to compare their mechanisms and effects side-by-side
          </p>
        </div>
      </div>

      {/* Drug Selector */}
      <div className="drug-selector-section">
        <h3 className="selector-title">Select Drugs to Compare (up to 4)</h3>
        <div className="drug-selector-grid">
          {availableDrugs.map((drug) => (
            <motion.button
              key={drug.id}
              type="button"
              className={`drug-select-btn ${selectedDrugs.includes(drug.id) ? "selected" : ""}`}
              style={{
                borderColor: drug.color,
                backgroundColor: selectedDrugs.includes(drug.id) ? drug.color : "white",
                color: selectedDrugs.includes(drug.id) ? "white" : drug.color,
              }}
              onClick={() => toggleDrug(drug.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="drug-btn-name">{drug.name}</span>
              {selectedDrugs.includes(drug.id) && (
                <X size={16} className="deselect-icon" />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      {selectedDrugs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Layers size={64} />
          </div>
          <h3>No drugs selected</h3>
          <p>Select drugs above to see their comparison</p>
        </div>
      ) : (
        <motion.div
          className="comparison-table-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="property-column">Property</th>
                {selectedDrugDetails.map(({ drug }) => (
                  <th key={drug.id} style={{ borderTopColor: drug.color }}>
                    <div className="drug-header" style={{ color: drug.color }}>
                      {drug.name}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Mechanism Row */}
              <tr>
                <td className="property-cell">
                  <strong>Mechanism of Action</strong>
                </td>
                {selectedDrugDetails.map(({ drug }) => (
                  <td key={drug.id}>{drug.primaryMechanism || drug.mechanism || "N/A"}</td>
                ))}
              </tr>

              {/* Glucose Reduction Row */}
              <tr>
                <td className="property-cell">
                  <strong>Glucose Reduction (HbA1c)</strong>
                </td>
                {selectedDrugDetails.map(({ drug, effects }) => (
                  <td key={drug.id}>
                    <span className="value-highlight glucose">
                      {effects?.glucose || "N/A"}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Weight Change Row */}
              <tr>
                <td className="property-cell">
                  <strong>Weight Effect</strong>
                </td>
                {selectedDrugDetails.map(({ drug, effects }) => (
                  <td key={drug.id}>
                    <span className={`value-highlight weight ${effects?.weight?.includes("↓") ? "loss" : effects?.weight?.includes("↑") ? "gain" : "neutral"}`}>
                      {effects?.weight || "Neutral"}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Target Organs Row */}
              <tr>
                <td className="property-cell">
                  <strong>Target Organs</strong>
                </td>
                {selectedDrugDetails.map(({ drug }) => (
                  <td key={drug.id}>
                    <div className="organs-list">
                      {drug.targetOrgans.map((organ, idx) => (
                        <span key={idx} className="organ-tag">
                          {organ}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Hypoglycemia Risk Row */}
              <tr>
                <td className="property-cell">
                  <strong>Hypoglycemia Risk</strong>
                </td>
                {selectedDrugDetails.map(({ drug, effects }) => (
                  <td key={drug.id}>
                    <span className={`risk-level risk-${effects?.physiology?.riskMeters?.hypoglycemia > 5 ? "high" : effects?.physiology?.riskMeters?.hypoglycemia > 2 ? "medium" : "low"}`}>
                      {effects?.physiology?.riskMeters?.hypoglycemia?.toFixed(1) || "0"}/10
                    </span>
                  </td>
                ))}
              </tr>

              {/* Side Effects Row */}
              <tr>
                <td className="property-cell">
                  <strong>Common Side Effects</strong>
                </td>
                {selectedDrugDetails.map(({ drug, effects }) => (
                  <td key={drug.id}>
                    <ul className="side-effects-list">
                      {(effects?.sideEffects || drug.sideEffects || []).slice(0, 3).map((effect, idx) => (
                        <li key={idx}>{effect}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Clinical Reasoning Row */}
              <tr>
                <td className="property-cell">
                  <strong>Clinical Reasoning</strong>
                </td>
                {selectedDrugDetails.map(({ drug, effects }) => (
                  <td key={drug.id}>
                    <div className="reasoning-text">
                      {effects?.reasoning || drug.notes || "Standard diabetes treatment"}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Dosing Row */}
              <tr>
                <td className="property-cell">
                  <strong>Typical Dosing</strong>
                </td>
                {selectedDrugDetails.map(({ drug }) => (
                  <td key={drug.id}>
                    {drug.dosing?.initial || drug.dosing || "Per clinical guidelines"}
                  </td>
                ))}
              </tr>

              {/* Contraindications Row */}
              <tr>
                <td className="property-cell">
                  <strong>Key Contraindications</strong>
                </td>
                {selectedDrugDetails.map(({ drug }) => (
                  <td key={drug.id}>
                    {drug.contraindications ? (
                      <ul className="contraindications-list">
                        {Object.values(drug.contraindications).slice(0, 2).map((contra, idx) => (
                          <li key={idx}>{typeof contra === 'string' ? contra : JSON.stringify(contra)}</li>
                        ))}
                      </ul>
                    ) : (
                      "Standard precautions"
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
}
