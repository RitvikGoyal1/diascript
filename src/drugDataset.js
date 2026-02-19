/**
 * Comprehensive T2DM Drug Dataset (Enhanced)
 * Used by AI to calculate effects, not hardcoded
 * Schema includes all required fields for physiological simulation
 * Updated to include detailed dosing, clinical scenarios, and Level 3 integration
 */

export const DRUG_DATASET = {
  metformin: {
    id: "metformin",
    name: "Metformin",
    class: "Biguanide",
    color: "#1e6fa5",
    primaryMechanism:
      "↓ hepatic glucose output, ↓ intestinal glucose absorption",
    targetOrgans: ["Liver", "Gut"],
    glucoseEffect: "↓ -1 to -1.5%",
    weightEffect: "Neutral to mild ↓",
    hormoneEffects: {
      insulin: "Neutral (↓ required)",
      glucagon: "↓",
      glp1: "Neutral",
    },
    sideEffects: [
      "GI upset (diarrhea, nausea, abdominal discomfort)",
      "Vitamin B12 deficiency (long-term)",
      "Lactic acidosis risk (if eGFR <30)",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "Very low",
      volumeDepletionRisk: "Very low",
      weightGainRisk: "Very low",
    },
    contraindications: {
      eGFR: "Use caution eGFR 30-44, discontinue if <30",
      acuteIllness: "Hold during dehydration/acute illness",
    },
    notes: "First-line therapy, weight neutral, synergistic with most agents",
    dosing: {
      initial: "500 mg once or twice daily with food",
      titration: "Increase by 500 mg weekly as tolerated",
      maximum: "2000 mg/day (1000 mg BID)",
      extendedRelease: "Available as XR formulation to reduce GI side effects",
    },
    clinicalContext: {
      monotherapy: "Preferred first-line for T2DM without ASCVD/HF/CKD",
      scenarios: ["Newly diagnosed T2DM", "No comorbidities", "Cost-conscious patient"],
    },
  },

  sglt2i: {
    id: "sglt2i",
    name: "SGLT2 Inhibitor",
    class: "SGLT2i (Sodium-Glucose Cotransporter-2 Inhibitor)",
    color: "#7c3aed",
    primaryMechanism: "↑ renal glucose excretion via SGLT2 blockade",
    targetOrgans: ["Kidney", "Pancreas", "Heart"],
    glucoseEffect: "↓ -0.5 to -1%",
    weightEffect: "Mild ↓ (2-4 lbs)",
    hormoneEffects: {
      insulin: "Neutral to ↓",
      glucagon: "↑",
      glp1: "↑",
    },
    sideEffects: [
      "Urinary tract infections (genital mycotic infections)",
      "Volume depletion (dehydration, hypotension)",
      "Diabetic ketoacidosis (rare, atypical presentation)",
      "Genital mycotic infections",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "Very low (glucagon ↑)",
      volumeDepletionRisk: "Moderate to high",
      weightGainRisk: "Very low",
    },
    cardiorenal: {
      heartFailure: "↓ HF hospitalization, ↓ CV mortality (HFrEF & HFpEF)",
      ckd: "↓ albuminuria, ↓ eGFR decline, renal protection",
    },
    contraindications: {
      heartFailure: "Preferred in HFrEF",
      ckd: "Preferred in CKD, use with caution if eGFR <20",
      volumeStatus: "Use caution in volume-depleted states",
    },
    notes:
      "Cardiorenal protection beyond glucose lowering, twice-daily dosing for some, once-daily for others (Dapagliflozin, Empagliflozin)",
  },

  glp1ra: {
    id: "glp1ra",
    name: "GLP-1 Receptor Agonist",
    class: "GLP-1 RA (Glucagon-Like Peptide-1 Receptor Agonist)",
    color: "#059669",
    primaryMechanism:
      "↑ insulin secretion (glucose-dependent), ↓ glucagon (fasting), ↓ gastric emptying",
    targetOrgans: ["Pancreas", "Gut", "Brain"],
    glucoseEffect: "↓ -1 to -1.5%",
    weightEffect: "Moderate to significant ↓ (4-10+ lbs)",
    hormoneEffects: {
      insulin: "↑ (glucose-dependent)",
      glucagon: "↓",
      glp1: "↑↑ (exogenous)",
    },
    sideEffects: [
      "Nausea (especially with titration)",
      "Vomiting, diarrhea, or constipation",
      "Abdominal discomfort",
      "Slowed gastric emptying",
      "Anorexia",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "Very low (glucose-dependent insulin secretion)",
      volumeDepletionRisk: "Low",
      weightGainRisk: "Negative (weight loss)",
    },
    cardiovascular: {
      ascvd: "↓ MACE (MI, stroke, CV death) in high-risk patients",
      weightLoss: "Significant weight loss benefit",
    },
    contraindications: {
      personalHistory:
        "Avoid if personal history medullary thyroid cancer or MEN 2",
      pancreatitis: "Caution in chronic pancreatitis",
      gastroparesis: "May worsen slowed gastric emptying",
    },
    notes:
      "Injectable (some oral semaglutide), strong CV/weight loss benefit, poor tolerability early (titrate slowly)",
  },

  dpp4i: {
    id: "dpp4i",
    name: "DPP-4 Inhibitor",
    class: "DPP-4i (Dipeptidyl Peptidase-4 Inhibitor)",
    color: "#d97706",
    primaryMechanism:
      "↑ GLP-1 and GIP (by blocking DPP-4 degradation), ↑ insulin, ↓ glucagon",
    targetOrgans: ["Pancreas", "Gut"],
    glucoseEffect: "↓ -0.5 to -0.8%",
    weightEffect: "Weight neutral",
    hormoneEffects: {
      insulin: "↑ (glucose-dependent)",
      glucagon: "↓ (glucose-dependent)",
      glp1: "↑ (incretin effect)",
    },
    sideEffects: [
      "Rare: pancreatitis",
      "Joint pain (arthralgia) - controversial",
      "Headache",
      "Nasopharyngitis",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "Very low (glucose-dependent)",
      volumeDepletionRisk: "Very low",
      weightGainRisk: "Very low",
    },
    renalFunction: {
      ckd: "Safe in CKD with dose adjustment",
      eGFR: "Sitagliptin: reduce if eGFR <50; Linagliptin: no adjustment needed",
    },
    contraindications: {
      pancreatitis: "History of pancreatitis - use with caution",
    },
    notes: "Oral, weight neutral, safe in CKD, modest efficacy but very safe",
  },

  tzd: {
    id: "tzd",
    name: "Thiazolidinedione",
    class: "TZD (Thiazolidinedione - PPAR-gamma Agonist)",
    color: "#dc2626",
    primaryMechanism:
      "↑ insulin sensitivity via PPAR-gamma activation in adipose tissue and muscle",
    targetOrgans: ["Liver", "Muscle", "Adipose tissue"],
    glucoseEffect: "↓ -0.5 to -1.5%",
    weightEffect: "Mild to moderate ↑ (3-6 lbs, fluid retention)",
    hormoneEffects: {
      insulin: "↓ (improved sensitivity)",
      glucagon: "Neutral",
      glp1: "Neutral",
    },
    sideEffects: [
      "Weight gain and fluid retention",
      "Edema (peripheral and pulmonary)",
      "Heart failure risk/worsening",
      "Bladder cancer risk (long-term pioglitazone)",
      "Bone loss and fracture risk",
      "Myocardial infarction (rosiglitazone - controversial)",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "Very low",
      volumeDepletionRisk: "Very low (actually ↑ fluid retention)",
      weightGainRisk: "High",
    },
    cardiovascular: {
      heartFailure: "AVOID in HFrEF or any HF (fluid retention worsens HF)",
    },
    contraindications: {
      heartFailure: "Absolute: avoid in HFrEF or symptomatic HFpEF",
      fluidRetention: "Avoid if history of edema or fluid overload",
    },
    notes:
      "Powerful insulin sensitizer but weight gain and HF risk limit use; now rarely used first-line",
  },

  sulfonylurea: {
    id: "sulfonylurea",
    name: "Sulfonylurea",
    class: "SU (Sulfonylurea - Insulin Secretagogue)",
    color: "#b45309",
    primaryMechanism:
      "Direct ↑↑ insulin secretion (glucose-independent, via SUR1 blockade on beta cells)",
    targetOrgans: ["Pancreas"],
    glucoseEffect: "↓ -1 to -1.5%",
    weightEffect: "Mild to moderate ↑ (2-5 lbs)",
    hormoneEffects: {
      insulin: "↑↑ (non-glucose-dependent, high basal)",
      glucagon: "↓",
      glp1: "Neutral",
    },
    sideEffects: [
      "Hypoglycemia (significant risk, especially if prolonged action)",
      "Weight gain",
      "Secondary failure (beta-cell exhaustion)",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "HIGH (glucose-independent secretion)",
      volumeDepletionRisk: "Very low",
      weightGainRisk: "Moderate to high",
    },
    contraindications: {
      hypoglycemia:
        "Avoid in patients at high risk of hypoglycemia (elderly, irregular meals, renal impairment)",
      glyburide: "Glyburide has prolonged half-life, high hypoglycemia risk",
    },
    notes:
      "Lowest cost but hypoglycemia and weight gain are major drawbacks; now considered 3rd/4th line",
  },

  insulin: {
    id: "insulin",
    name: "Insulin",
    class: "Insulin (Exogenous Insulin)",
    color: "#475569",
    primaryMechanism:
      "↑↑ glucose uptake in muscle and adipose, ↓ hepatic glucose output",
    targetOrgans: [
      "Pancreas (exogenous replacement)",
      "Muscle",
      "Liver",
      "Adipose",
    ],
    glucoseEffect: "↓ potent (can achieve any A1c if dosed adequately)",
    weightEffect: "Mild to moderate ↑ (weight gain from anabolic effects)",
    hormoneEffects: {
      insulin: "↑↑ (exogenous)",
      glucagon: "↓",
      glp1: "Neutral",
    },
    sideEffects: [
      "Hypoglycemia (major risk if over-dosed)",
      "Weight gain (anabolic hormone)",
      "Lipohypertrophy (injection site hypertrophy)",
      "Cold storage requirement (logistical barrier)",
      "Injection anxiety/needle phobia",
    ],
    riskIndicators: {
      hypoglycemiaRisk: "HIGH (often inappropriately dosed)",
      volumeDepletionRisk: "Very low",
      weightGainRisk: "Moderate to high",
    },
    types: {
      basal:
        "Glargine, Degludec, Detemir (once or twice daily, 24-42 hr duration)",
      rapid: "Aspart, Lispro, Glulisine (before meals, 15-30 min onset)",
      intermediate: "NPH (less commonly used)",
    },
    contraindications: {
      none: "No absolute contraindications; relative caution in hypoglycemia-prone patients",
    },
    notes:
      "Most effective for any A1c; requires frequent monitoring, logistical challenges (refrigeration, injection)",
  },
};

/**
 * Drug interaction matrix
 * Describes additive/synergistic effects when drugs are combined
 */
export const DRUG_INTERACTIONS = {
  "metformin:sglt2i": {
    glucoseAdditive: true,
    weight: "↓↓ (additive)",
    note: "Synergistic - commonly used combination",
  },
  "metformin:glp1ra": {
    glucoseAdditive: true,
    weight: "↓↓ (strong weight loss from GLP-1)",
    note: "Excellent combination for weight loss and glucose",
  },
  "metformin:dpp4i": {
    glucoseAdditive: true,
    weight: "Neutral to mild ↓",
    note: "Safe, commonly used, modest additive effect",
  },
  "metformin:tzd": {
    glucoseAdditive: true,
    weight: "Neutral (metformin mild ↓ vs TZD ↑)",
    note: "Effective but TZD weight gain offsets metformin benefit",
  },
  "sglt2i:glp1ra": {
    glucoseAdditive: true,
    weight: "↓↓ (synergistic weight loss)",
    cardiovascular: "↓↓ CV risk (both have CV benefit)",
    note: "Excellent dual cardiorenal and CV protection",
  },
  "sglt2i:sulfonylurea": {
    glucoseAdditive: true,
    hypoglycemia: "↑ hypoglycemia risk (SU is dangerous)",
    note: "May need SU dose reduction",
  },
  "glp1ra:tzd": {
    glucoseAdditive: true,
    weight: "Neutral (GLP-1 ↓ vs TZD ↑)",
    note: "Effective but TZD gains offset GLP-1 weight loss",
  },
  "insulin:sulfonylurea": {
    glucoseAdditive: true,
    hypoglycemia: "↑↑ SEVERE hypoglycemia risk",
    note: "Avoid together; if needed, reduce SU significantly",
  },
  "insulin:glp1ra": {
    glucoseAdditive: true,
    hypoglycemia: "↓ (GLP-1 glucose-dependent, reduces basal hypoglycemia)",
    weight: "↓ (GLP-1 mitigates insulin weight gain)",
    note: "Good combination for basal-bolus + mealtime GLP-1",
  },
};

/**
 * Organ visualization data
 */
export const ORGANS = {
  liver: {
    name: "Liver",
    color: "#eab308",
    position: { top: "15%", right: "20%" },
    description: "Hepatic glucose output",
  },
  pancreas: {
    name: "Pancreas",
    color: "#ec4899",
    position: { top: "35%", right: "15%" },
    description: "Insulin & glucagon secretion",
  },
  kidney: {
    name: "Kidney",
    color: "#3b82f6",
    position: { top: "45%", right: "22%" },
    description: "Glucose reabsorption & excretion",
  },
  gut: {
    name: "Gut",
    color: "#f97316",
    position: { top: "50%", left: "15%" },
    description: "GLP-1 secretion & nutrient absorption",
  },
  muscle_fat: {
    name: "Peripheral Tissue",
    color: "#22c55e",
    position: { bottom: "25%", left: "20%" },
    description: "Glucose uptake & utilization",
  },
};

/**
 * Arrow flow definitions
 * Each arrow represents glucose or hormone flow between organs
 */
export const BASELINE_ARROWS = [
  {
    id: "hepatic_output",
    from: "liver",
    to: "blood",
    label: "Hepatic glucose output",
    baseThickness: 8, // High in T2DM
    color: "red",
    hormoneFlow: false,
  },
  {
    id: "pancreatic_insulin",
    from: "pancreas",
    to: "blood",
    label: "Insulin secretion",
    baseThickness: 3, // Low in T2DM (resistance)
    color: "blue",
    hormoneFlow: true,
  },
  {
    id: "pancreatic_glucagon",
    from: "pancreas",
    to: "blood",
    label: "Glucagon",
    baseThickness: 5, // Elevated in T2DM
    color: "orange",
    hormoneFlow: true,
  },
  {
    id: "kidney_reab",
    from: "blood",
    to: "kidney",
    label: "Glucose reabsorption",
    baseThickness: 4,
    color: "yellow",
    hormoneFlow: false,
  },
  {
    id: "gut_glp1",
    from: "gut",
    to: "blood",
    label: "GLP-1 secretion",
    baseThickness: 2, // Low in T2DM
    color: "green",
    hormoneFlow: true,
  },
  {
    id: "tissue_uptake",
    from: "blood",
    to: "muscle_fat",
    label: "Glucose uptake (insulin-mediated)",
    baseThickness: 2, // Low in T2DM (resistance)
    color: "green",
    hormoneFlow: false,
  },
];
