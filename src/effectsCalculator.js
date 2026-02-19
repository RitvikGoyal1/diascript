/**
 * Drug Effects Calculator Service
 * Computes physiological effects from the drug dataset
 * AI queries this for dynamic, data-driven calculations
 */

import {
  DRUG_DATASET,
  DRUG_INTERACTIONS,
  BASELINE_ARROWS,
  ORGANS,
} from "./drugDataset";

/**
 * Calculate effects for a single drug
 */
export function calculateDrugEffects(drugId) {
  const drug = DRUG_DATASET[drugId];
  if (!drug) return null;

  return {
    drugId,
    drugName: drug.name,
    mechanism: drug.primaryMechanism,
    targetOrgans: drug.targetOrgans,
    glucose: drug.glucoseEffect,
    weight: drug.weightEffect,
    hormones: drug.hormoneEffects,
    sideEffects: drug.sideEffects,
    risks: drug.riskIndicators,
    physiology: computePhysiologicalChanges(drug),
    reasoning: generateCausalReasoning(drug),
  };
}

/**
 * Calculate combined effects for multiple drugs
 * Handles interactions from the dataset
 */
export function calculateCombinedEffects(selectedDrugIds) {
  if (!selectedDrugIds || selectedDrugIds.length === 0) {
    return null;
  }

  // Get individual effects
  const individualEffects = selectedDrugIds
    .map(calculateDrugEffects)
    .filter(Boolean);

  if (individualEffects.length === 0) return null;

  // If only one drug, return its effects
  if (individualEffects.length === 1) {
    return individualEffects[0];
  }

  // Combine effects for multiple drugs
  return {
    drugs: individualEffects,
    combined: {
      mechanisms: individualEffects.map((e) => e.mechanism).join(" + "),
      organTargets: [
        ...new Set(individualEffects.flatMap((e) => e.targetOrgans)),
      ],
      glucoseEffect: combineGlucoseEffects(individualEffects),
      weightEffect: combineWeightEffects(individualEffects),
      hormoneCombined: combineHormoneEffects(individualEffects),
      allSideEffects: [
        ...new Set(individualEffects.flatMap((e) => e.sideEffects)),
      ],
      riskSummary: combineRisks(individualEffects),
      physiology: combinedPhysiologicalChanges(individualEffects),
      interactions: detectInteractions(selectedDrugIds),
      reasoning: generateCombinedReasoning(individualEffects),
    },
  };
}

/**
 * Compute physiological changes at organ/arrow level
 * Returns modifications to arrows and organ states
 */
function computePhysiologicalChanges(drug) {
  const changes = {
    arrowMods: {}, // Arrow thickness/color changes
    organMods: {}, // Organ-level effects
    riskMeters: {},
  };

  // Map drug mechanisms to arrow and organ changes
  switch (drug.id) {
    case "metformin":
      changes.arrowMods = {
        hepatic_output: { thicknessChange: -3, note: "↓ hepatic glucose" },
        gut_glp1: { thicknessChange: 1, note: "↑ GLP-1 slightly" },
      };
      changes.organMods = {
        liver: { intensity: "↓ high output", color: "yellow-400" },
      };
      changes.riskMeters = {
        hypoglycemia: 1,
        volumeDepletion: 0,
        weight: -1,
      };
      break;

    case "sglt2i":
      changes.arrowMods = {
        kidney_reab: { thicknessChange: -4, note: "↑ glucose excretion" },
        pancreatic_glucagon: { thicknessChange: 2, note: "↑ glucagon" },
        pancreatic_insulin: { thicknessChange: -1, note: "↓ required insulin" },
      };
      changes.organMods = {
        kidney: {
          intensity: "↑ glycosuria",
          color: "blue-300",
          sideEffect: "UTI risk ↑",
        },
      };
      changes.riskMeters = {
        hypoglycemia: -2,
        volumeDepletion: 3,
        weight: -2,
      };
      break;

    case "glp1ra":
      changes.arrowMods = {
        pancreatic_insulin: {
          thicknessChange: 3,
          note: "↑ insulin (glucose-dep)",
        },
        pancreatic_glucagon: { thicknessChange: -2, note: "↓ glucagon" },
        gut_glp1: { thicknessChange: 4, note: "↑↑ GLP-1 exogenous" },
        hepatic_output: { thicknessChange: -2, note: "↓ glucagon suppression" },
      };
      changes.organMods = {
        pancreas: { intensity: "↑ insulin (glucose-dep)", color: "pink-300" },
        gut: { intensity: "↓ gastric emptying", sideEffect: "Nausea" },
      };
      changes.riskMeters = {
        hypoglycemia: -1,
        volumeDepletion: -1,
        weight: -3,
      };
      break;

    case "dpp4i":
      changes.arrowMods = {
        pancreatic_insulin: {
          thicknessChange: 2,
          note: "↑ insulin (glucose-dep)",
        },
        pancreatic_glucagon: {
          thicknessChange: -1,
          note: "↓ glucagon (glucose-dep)",
        },
        gut_glp1: { thicknessChange: 3, note: "↑ GLP-1 (intact)" },
      };
      changes.organMods = {
        pancreas: { intensity: "↑ incretin effect", color: "pink-200" },
      };
      changes.riskMeters = {
        hypoglycemia: 0,
        volumeDepletion: 0,
        weight: 0,
      };
      break;

    case "tzd":
      changes.arrowMods = {
        tissue_uptake: { thicknessChange: 3, note: "↑↑ glucose uptake" },
        pancreatic_insulin: { thicknessChange: -2, note: "↓ required insulin" },
      };
      changes.organMods = {
        muscle_fat: {
          intensity: "↑↑ insulin sensitivity",
          color: "green-400",
          sideEffect: "Fluid retention ↑",
        },
      };
      changes.riskMeters = {
        hypoglycemia: -1,
        volumeDepletion: -2,
        weight: 2,
      };
      break;

    case "sulfonylurea":
      changes.arrowMods = {
        pancreatic_insulin: {
          thicknessChange: 5,
          note: "↑↑ insulin (glucose-indep)",
        },
      };
      changes.organMods = {
        pancreas: {
          intensity: "↑↑ forced insulin secretion",
          color: "pink-500",
          sideEffect: "Hypoglycemia HIGH",
        },
      };
      changes.riskMeters = {
        hypoglycemia: 4,
        volumeDepletion: 0,
        weight: 2,
      };
      break;

    case "insulin":
      changes.arrowMods = {
        tissue_uptake: { thicknessChange: 4, note: "↑↑ glucose disposal" },
        hepatic_output: { thicknessChange: -4, note: "↓ HGO suppressed" },
        pancreatic_insulin: {
          thicknessChange: -3,
          note: "↓ endogenous insulin",
        },
      };
      changes.organMods = {
        muscle_fat: {
          intensity: "↑↑↑ glucose uptake",
          color: "green-500",
        },
      };
      changes.riskMeters = {
        hypoglycemia: 3,
        volumeDepletion: 0,
        weight: 2,
      };
      break;

    default:
      break;
  }

  return changes;
}

/**
 * Combine physiological changes from multiple drugs
 */
function combinedPhysiologicalChanges(effectsList) {
  const combined = {
    arrowMods: {},
    organMods: {},
    riskMeters: { hypoglycemia: 0, volumeDepletion: 0, weight: 0 },
  };

  effectsList.forEach((effect) => {
    const phys = effect.physiology;

    // Aggregate arrow modifications
    Object.keys(phys.arrowMods).forEach((arrow) => {
      if (!combined.arrowMods[arrow]) {
        combined.arrowMods[arrow] = { totalChange: 0, notes: [] };
      }
      combined.arrowMods[arrow].totalChange +=
        phys.arrowMods[arrow].thicknessChange;
      combined.arrowMods[arrow].notes.push(phys.arrowMods[arrow].note);
    });

    // Aggregate risk meters
    Object.keys(phys.riskMeters).forEach((risk) => {
      combined.riskMeters[risk] += phys.riskMeters[risk];
    });
  });

  // Clamp risk meters to 0-5 scale
  Object.keys(combined.riskMeters).forEach((risk) => {
    combined.riskMeters[risk] = Math.max(
      0,
      Math.min(5, combined.riskMeters[risk]),
    );
  });

  return combined;
}

/**
 * Generate causal reasoning explanation
 */
function generateCausalReasoning(drug) {
  const cause = drug.primaryMechanism;
  const targets = drug.targetOrgans.join(", ");
  const glucose = drug.glucoseEffect;
  const sideDefault = drug.sideEffects ? drug.sideEffects[0] : "None";

  let explanation = `${drug.name} → ${cause} → `;

  // Add target organ effects
  if (drug.id === "metformin") {
    explanation += `liver glucose output ↓ + gut glucose absorption ↓ → plasma glucose ${glucose}`;
  } else if (drug.id === "sglt2i") {
    explanation += `renal glucose excretion ↑ → urinary glucose ↑ → ${sideDefault}`;
  } else if (drug.id === "glp1ra") {
    explanation += `insulin ↑ (glucose-depended) + glucagon ↓ + gastric emptying ↓ → glucose ${glucose} + nausea (early), then weight loss`;
  } else if (drug.id === "dpp4i") {
    explanation += `GLP-1 & GIP intact longer → insulin ↑ (glucose-dep) + glucagon ↓ → glucose ${glucose}, weight neutral`;
  } else if (drug.id === "tzd") {
    explanation += `insulin sensitivity ↑↑ in muscle/adipose → glucose uptake ↑ → glucose ${glucose}, but fluid retention & weight ↑`;
  } else if (drug.id === "sulfonylurea") {
    explanation += `insulin secretion ↑↑ (non-glucose-dependent) → basal hyperinsulinemia → hypoglycemia RISK ↑↑`;
  } else if (drug.id === "insulin") {
    explanation += `glucose uptake ↑↑ (all tissues) + HGO ↓ → potent glucose lowering, but hypoglycemia & weight ↑`;
  }

  return explanation;
}

/**
 * Generate combined reasoning for multiple drugs
 */
function generateCombinedReasoning(effectsList) {
  if (effectsList.length === 1) {
    return effectsList[0].reasoning;
  }

  const mechanisms = effectsList.map((e) => e.drugName).join(" + ");
  const targets = [...new Set(effectsList.flatMap((e) => e.targetOrgans))].join(
    ", ",
  );

  let reasoning = `${mechanisms} → targets (${targets}) → `;

  // Identify synergies or conflicts
  const hasMetformin = effectsList.some((e) => e.drugId === "metformin");
  const hasSGLT2i = effectsList.some((e) => e.drugId === "sglt2i");
  const hasGLP1 = effectsList.some((e) => e.drugId === "glp1ra");
  const hasSU = effectsList.some((e) => e.drugId === "sulfonylurea");

  if (hasMetformin && hasSGLT2i) {
    reasoning +=
      "synergistic glucose ↓↓ (↓ HGO + ↑ glycosuria), additive weight loss, but volume depletion risk ↑. ";
  }
  if (hasMetformin && hasGLP1) {
    reasoning +=
      "strong glucose control + significant weight loss, excellent combination. ";
  }
  if (hasSU && hasGLP1) {
    reasoning +=
      "synergistic glucose ↓ but hypoglycemia risk ↑ (SU) partially mitigated by GLP-1 (glucose-dep). ";
  }
  if (hasSU && hasSGLT2i) {
    reasoning +=
      "synergistic glucose ↓ but hypoglycemia risk ↑ — consider SU dose reduction. ";
  }
  if (hasGLP1 && hasSGLT2i) {
    reasoning +=
      "dual cardiorenal + CV protection, excellent for high-risk patients. ";
  }

  reasoning += "Regular monitoring essential.";
  return reasoning;
}

/**
 * Combine glucose effects (cumulative, not multiplicative)
 */
function combineGlucoseEffects(effectsList) {
  const effects = effectsList.map((e) => {
    const num = parseFloat(e.glucose.match(/[-]?\d+\.?\d*/)[0]);
    return num;
  });
  const total = effects.reduce((a, b) => a + b, 0);
  return `↓ ${Math.abs(total).toFixed(1)}% (additive)`;
}

/**
 * Combine weight effects
 */
function combineWeightEffects(effectsList) {
  const effects = effectsList.map((e) => {
    if (e.weight.includes("↑")) return 2;
    if (e.weight.includes("Neutral")) return 0;
    if (e.weight.includes("↓")) return -2;
    return 0;
  });
  const total = effects.reduce((a, b) => a + b, 0);
  if (total > 0) return "Moderate ↑ (weight gain)";
  if (total < -1) return "Significant ↓ (weight loss)";
  if (total < 0) return "Mild ↓";
  return "Neutral";
}

/**
 * Combine hormone effects
 */
function combineHormoneEffects(effectsList) {
  const combined = {
    insulin: 0,
    glucagon: 0,
    glp1: 0,
  };

  effectsList.forEach((effect) => {
    Object.keys(effect.hormones).forEach((hormone) => {
      const val = effect.hormones[hormone];
      if (val.includes("↑↑")) combined[hormone] += 2;
      else if (val.includes("↑")) combined[hormone] += 1;
      else if (val.includes("↓")) combined[hormone] -= 1;
    });
  });

  return {
    insulin:
      combined.insulin > 0
        ? `↑ (net +${combined.insulin})`
        : combined.insulin < 0
          ? `↓ (net ${combined.insulin})`
          : "Neutral",
    glucagon:
      combined.glucagon > 0
        ? `↑ (net +${combined.glucagon})`
        : combined.glucagon < 0
          ? `↓ (net ${combined.glucagon})`
          : "Neutral",
    glp1:
      combined.glp1 > 0
        ? `↑ (net +${combined.glp1})`
        : combined.glp1 < 0
          ? `↓ (net ${combined.glp1})`
          : "Neutral",
  };
}

/**
 * Combine risk indicators
 */
function combineRisks(effectsList) {
  const riskSum = {
    hypoglycemia: 0,
    volumeDepletion: 0,
    weight: 0,
  };

  effectsList.forEach((effect) => {
    riskSum.hypoglycemia += mapRiskToNumber(effect.risks.hypoglycemiaRisk);
    riskSum.volumeDepletion += mapRiskToNumber(
      effect.risks.volumeDepletionRisk,
    );
    riskSum.weight += mapRiskToNumber(effect.risks.weightGainRisk);
  });

  return {
    hypoglycemiaLevel: Math.max(0, Math.min(5, riskSum.hypoglycemia)),
    volumeDepletionLevel: Math.max(0, Math.min(5, riskSum.volumeDepletion)),
    weightGainLevel: Math.max(0, Math.min(5, riskSum.weight)),
  };
}

/**
 * Map risk text to numeric scale
 */
function mapRiskToNumber(riskText) {
  if (riskText.includes("Very low")) return 0;
  if (riskText.includes("Low")) return 1;
  if (riskText.includes("Moderate")) return 2;
  if (riskText.includes("High")) return 3;
  if (riskText.includes("SEVERE")) return 5;
  return 0;
}

/**
 * Detect interactions between drugs
 */
function detectInteractions(drugIds) {
  const interactions = [];

  for (let i = 0; i < drugIds.length; i++) {
    for (let j = i + 1; j < drugIds.length; j++) {
      const key1 = `${drugIds[i]}:${drugIds[j]}`;
      const key2 = `${drugIds[j]}:${drugIds[i]}`;
      const interaction = DRUG_INTERACTIONS[key1] || DRUG_INTERACTIONS[key2];

      if (interaction) {
        interactions.push({
          drugs: [drugIds[i], drugIds[j]],
          detail: interaction,
        });
      }
    }
  }

  return interactions;
}

/**
 * Get causal explanation for a specific organ/effect
 */
export function getEffectExplanation(drugId, effectType) {
  const drug = DRUG_DATASET[drugId];
  if (!drug) return null;

  const explanations = {
    glucose: `${drug.name} lowers glucose via: ${drug.primaryMechanism}, with effect ${drug.glucoseEffect}`,
    weight: `Weight change: ${drug.weightEffect} due to ${drug.id === "glp1ra" ? "slowed gastric emptying + anorexia" : drug.id === "sulfonylurea" ? "increased hunger from hyperinsulinemia" : drug.id === "insulin" ? "anabolic hormone effects" : "mechanism varies"}`,
    hypoglycemia: `Hypoglycemia risk: ${drug.riskIndicators.hypoglycemiaRisk}. ${drug.id === "sulfonylurea" ? "Non-glucose-dependent insulin secretion creates baseline high insulin and hypoglycemia risk." : drug.id === "insulin" ? "Requires careful dosing; over-dosing causes hypoglycemia." : "Glucose-dependent mechanisms minimize risk."}`,
    sideEffects: `Common side effects: ${drug.sideEffects ? drug.sideEffects.slice(0, 2).join(", ") : "None"}. These arise from: ${drug.primaryMechanism}`,
  };

  return explanations[effectType] || explanations.glucose;
}
