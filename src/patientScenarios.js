/**
 * Comprehensive Level 3 Patient Scenarios
 * Based on detailed clinical specifications
 * Includes: T2DM alone, ASCVD, HF, CKD, obesity, hypoglycemia risk, severe hyperglycemia
 */

export const PATIENT_SCENARIOS = {
  // Scenario 1: T2DM Alone (No ASCVD, No HF, No CKD)
  t2dm_alone_newly_diagnosed: {
    id: "T2DM-001",
    category: "T2DM Alone",
    demographics: {
      age: 52,
      sex: "Male",
      ethnicity: "South Asian",
      occupation: "Office worker",
      location: "Scarborough, Ontario",
    },
    presentation: {
      chiefComplaint: "Feeling very thirsty and urinating frequently for past 3 months",
      hpi:
        "52-year-old South Asian male presents with polyuria, polydipsia, and 15-pound unintentional weight loss over 3 months. Denies chest pain, shortness of breath. Family history significant for T2DM in father.",
      physicalExam: {
        vitals: "BP 128/82 mmHg, HR 76 bpm, BMI 28.5, Weight 185 lbs",
        general: "Alert, oriented, appears well",
        cvrs: "Regular rate and rhythm, no murmurs",
        resp: "Clear to auscultation bilaterally",
      },
      labs: {
        hba1c: 8.2,
        fastingGlucose: 165,
        egfr: 85,
        creatinine: 0.9,
        ldl: 3.2,
        triglycerides: 2.1,
        alt: 32,
        ast: 28,
      },
    },
    pastMedicalHistory: ["Hypertension (well-controlled on ramipril)"],
    socialHistory: {
      smoking: "Non-smoker",
      alcohol: "Occasional",
      exercise: "Sedentary lifestyle",
      diet: "High carbohydrate intake",
    },
    comorbidities: [],
    sdoh: {
      insurance: "Provincial health coverage (OHIP)",
      income: "Middle income",
      foodAccess: "Good access to healthy food",
      coldStorage: true,
      language: "Fluent English",
      adherence: "Good medication adherence history",
    },
    correctAnswer: {
      medication: "Metformin",
      dosing: {
        initial: "500 mg PO once daily with dinner",
        titration: "Increase by 500 mg weekly as tolerated",
        target: "1000 mg PO BID (maximum 2000 mg/day)",
        alternative: "Extended-release formulation if GI intolerance",
      },
      rationale: [
        "First-line therapy for T2DM without established ASCVD, HF, or CKD",
        "HbA1c reduction: 1-1.5%",
        "Weight neutral or mild weight loss",
        "Low hypoglycemia risk",
        "Cost-effective",
        "eGFR >45, safe to use",
      ],
      monitoring: [
        "Recheck HbA1c in 3 months",
        "Annual eGFR and creatinine",
        "Vitamin B12 levels annually (long-term use)",
        "Assess for GI side effects at follow-up",
      ],
      lifestyle: [
        "Mediterranean-style diet or DASH diet",
        "Caloric reduction if BMI >25",
        "≥150 minutes/week moderate aerobic exercise",
        "Resistance training 2-3x/week",
        "Weight loss goal: 5-10% if overweight",
      ],
    },
    alternativeCorrect: ["If HbA1c >9% or >1.5% above target, consider dual therapy with metformin + DPP-4i or metformin + SGLT2i"],
    contraindications: {
      wrong: ["Insulin (not first-line for mild T2DM)", "Sulfonylurea (higher hypoglycemia risk)", "GLP-1 RA (costly, no ASCVD indication)"],
    },
    pendletonFeedback: {
      whatWentWell: [
        "Recognized metformin as first-line therapy",
        "Considered patient's eGFR before prescribing",
        "Chose weight-neutral agent appropriate for BMI 28.5",
      ],
      whatCanImprove: [
        "Remember to titrate metformin slowly to minimize GI side effects",
        "Consider dual therapy if HbA1c is >1.5% above target at diagnosis",
        "Don't forget annual B12 monitoring with long-term metformin use",
      ],
    },
  },

  // Scenario 2: Patient with Established ASCVD
  ascvd_prior_mi: {
    id: "ASCVD-001",
    category: "Established ASCVD",
    demographics: {
      age: 64,
      sex: "Male",
      ethnicity: "Caucasian",
      occupation: "Retired teacher",
      location: "Scarborough, Ontario",
    },
    presentation: {
      chiefComplaint: "Follow-up for T2DM management after recent myocardial infarction",
      hpi:
        "64-year-old male with T2DM (5-year history) on metformin 1000 mg BID, presents 6 weeks post-MI (anterior STEMI, treated with PCI). HbA1c remains 8.5% despite metformin. Seeking optimization of diabetes management for CV risk reduction.",
      physicalExam: {
        vitals: "BP 118/72 mmHg (on ACEi + beta-blocker), HR 68 bpm, BMI 32, Weight 220 lbs",
        general: "Well-appearing, no acute distress",
        cvrs: "Regular rate, no murmurs, well-healed sternal wound",
      },
      labs: {
        hba1c: 8.5,
        fastingGlucose: 178,
        egfr: 72,
        creatinine: 1.1,
        ldl: 1.8,
        troponin: "Normal (post-MI baseline)",
        bnp: 145,
      },
    },
    pastMedicalHistory: ["Anterior STEMI 6 weeks ago (PCI with stent)", "HTN", "Dyslipidemia", "T2DM (5 years)"],
    medications: ["Metformin 1000 mg BID", "Aspirin 81 mg", "Atorvastatin 80 mg", "Ramipril 10 mg", "Metoprolol 50 mg BID", "Clopidogrel 75 mg"],
    comorbidities: ["Established ASCVD (prior MI)"],
    sdoh: {
      insurance: "OHIP + private drug coverage",
      income: "Pension, moderate income",
      foodAccess: "Good",
      coldStorage: true,
      adherence: "Excellent adherence post-MI",
    },
    correctAnswer: {
      medication: "GLP-1 Receptor Agonist (Semaglutide or Liraglutide)",
      dosing: {
        semaglutide: {
          subcutaneous: "Start 0.25 mg SC weekly x 4 weeks → 0.5 mg weekly → 1 mg weekly",
          oral: "Start 3 mg PO daily x 30 days → 7 mg daily → 14 mg daily (if needed)",
        },
        liraglutide: "Start 0.6 mg SC daily x 1 week → 1.2 mg daily → 1.8 mg daily (max)",
      },
      rationale: [
        "Proven cardiovascular benefit (↓ MACE: MI, stroke, CV death)",
        "HbA1c reduction: 1-1.5%",
        "Significant weight loss (important for BMI 32)",
        "Low hypoglycemia risk (glucose-dependent insulin secretion)",
        "SUSTAIN-6, LEADER trials demonstrated CV mortality reduction",
        "Continue metformin for additive glucose-lowering effect",
      ],
      alternatives: [
        "SGLT2 inhibitor (empagliflozin 10-25 mg daily) also acceptable for CV benefit",
        "Dual therapy: GLP-1 RA + SGLT2i for maximum cardiorenal protection",
      ],
      monitoring: [
        "Recheck HbA1c in 3 months",
        "Monitor for GI side effects (nausea) especially during titration",
        "Weight tracking (expect 4-10 lb loss)",
        "Blood pressure monitoring (GLP-1 may lower BP slightly)",
      ],
      lifestyle: [
        "Mediterranean diet (proven CV benefit)",
        "≥150 min/week aerobic exercise as tolerated post-MI",
        "Cardiac rehabilitation program referral",
        "Weight loss goal: 5-10%",
        "Smoking cessation if applicable",
      ],
    },
    contraindications: {
      wrong: [
        "Sulfonylurea (no CV benefit, high hypoglycemia risk)",
        "TZD (fluid retention, may worsen HF risk)",
        "DPP-4i (no proven CV benefit)",
        "Insulin alone (weight gain, no CV mortality benefit)",
      ],
      avoidRationale: "Patient with established ASCVD requires agent with proven cardiovascular outcome benefit (GLP-1 RA or SGLT2i)",
    },
    pendletonFeedback: {
      whatWentWell: [
        "Recognized established ASCVD as indication for GLP-1 RA",
        "Considered weight loss benefit (BMI 32)",
        "Planned to continue metformin for dual therapy",
      ],
      whatCanImprove: [
        "Remember to cite specific trials (LEADER, SUSTAIN-6) showing MACE reduction",
        "Consider SGLT2i as alternative or dual therapy for cardiorenal protection",
        "Counsel patient on GI side effects and slow titration strategy",
      ],
    },
  },

  // Scenario 3: Heart Failure (HFrEF)
  heart_failure_hfref: {
    id: "HF-001",
    category: "Heart Failure with Reduced Ejection Fraction",
    demographics: {
      age: 58,
      sex: "Female",
      ethnicity: "African Canadian",
      occupation: "Nurse",
      location: "Scarborough, Ontario",
    },
    presentation: {
      chiefComplaint: "Worsening shortness of breath and ankle swelling despite T2DM medications",
      hpi:
        "58-year-old female with T2DM (8-year history) and HFrEF (EF 30%) presents with worsening dyspnea on exertion (DOE) and peripheral edema. Currently on metformin 1000 mg BID and pioglitazone 30 mg daily. HbA1c 8.8%. Echocardiogram shows reduced EF 30%, mild pulmonary hypertension.",
      physicalExam: {
        vitals: "BP 135/85 mmHg, HR 88 bpm, BMI 34, Weight 195 lbs, JVP elevated 8 cm",
        cvrs: "S3 gallop, 2+ pitting edema bilateral ankles",
        resp: "Mild bibasilar crackles",
      },
      labs: {
        hba1c: 8.8,
        fastingGlucose: 185,
        egfr: 68,
        creatinine: 1.0,
        bnp: 850,
        ldl: 2.9,
      },
    },
    pastMedicalHistory: ["T2DM (8 years)", "HFrEF (EF 30%)", "HTN", "Obesity"],
    medications: ["Metformin 1000 mg BID", "Pioglitazone 30 mg daily", "Sacubitril-valsartan 49/51 mg BID", "Bisoprolol 5 mg daily", "Furosemide 40 mg daily"],
    comorbidities: ["Heart Failure with reduced EF (HFrEF)"],
    correctAnswer: {
      medication: "SGLT2 Inhibitor (Dapagliflozin or Empagliflozin)",
      dosing: {
        dapagliflozin: "10 mg PO once daily (no titration needed)",
        empagliflozin: "10 mg PO once daily (may increase to 25 mg daily)",
      },
      immediateAction: "STOP Pioglitazone immediately (worsening fluid retention and HF)",
      rationale: [
        "SGLT2i proven to ↓ HF hospitalization and CV death in HFrEF (DAPA-HF, EMPEROR-Reduced trials)",
        "Cardiorenal protection independent of glucose-lowering",
        "Weight loss benefit (↓ fluid retention)",
        "No fluid retention risk (unlike TZD)",
        "Safe to use with eGFR >20",
        "HbA1c reduction: 0.5-1% (modest but sufficient)",
      ],
      contraindication: "Avoid TZDs in ANY heart failure (causes fluid retention, worsens HF)",
      monitoring: [
        "Weekly weight monitoring (daily weights for patient)",
        "BNP levels to assess HF status",
        "Recheck HbA1c in 3 months",
        "eGFR monitoring (SGLT2i safe in CKD)",
        "Monitor for volume depletion initially",
      ],
      lifestyle: [
        "Sodium restriction (<2g/day)",
        "Fluid restriction (1.5-2L/day)",
        "Daily weight monitoring",
        "Exercise as tolerated (cardiac rehab)",
        "Weight loss: 5-10% goal",
      ],
    },
    alternativeCorrect: ["GLP-1 RA acceptable but SGLT2i preferred for HF-specific outcomes"],
    contraindications: {
      critical: ["Pioglitazone (TZD) - MUST AVOID in any heart failure (fluid retention worsens HF)"],
      wrong: ["Insulin if fluid overload present (may worsen edema)", "Any agent causing fluid retention"],
    },
    pendletonFeedback: {
      whatWentWell: [
        "Identified SGLT2i as preferred agent for HFrEF",
        "Recognized need to discontinue pioglitazone immediately",
        "Understood cardiorenal protection beyond glucose lowering",
      ],
      whatCanImprove: [
        "Remember TZDs are CONTRAINDICATED in HF (fluid retention)",
        "Cite DAPA-HF or EMPEROR-Reduced trials for HF mortality benefit",
        "Consider sodium/fluid restriction as key non-pharmacologic intervention",
      ],
    },
  },

  // Scenario 4: Chronic Kidney Disease
  ckd_stage_3: {
    id: "CKD-001",
    category: "Chronic Kidney Disease",
    demographics: {
      age: 67,
      sex: "Male",
      ethnicity: "South Asian",
      occupation: "Retired accountant",
      location: "Scarborough, Ontario",
    },
    presentation: {
      chiefComplaint: "Follow-up for T2DM and worsening kidney function",
      hpi:
        "67-year-old male with T2DM (12-year history), HTN, and progressive CKD (stage 3b). Recent labs show declining eGFR (38 mL/min), albuminuria (ACR 450 mg/g). Currently on metformin 1000 mg BID but eGFR now below safe threshold. HbA1c 8.6%.",
      physicalExam: {
        vitals: "BP 142/88 mmHg, HR 72 bpm, BMI 29, Weight 180 lbs",
        general: "Pale, mild fatigue",
        cvrs: "Regular rate, no murmurs",
      },
      labs: {
        hba1c: 8.6,
        fastingGlucose: 172,
        egfr: 38,
        creatinine: 1.9,
        acr: 450,
        potassium: 4.8,
        hemoglobin: 115,
      },
    },
    pastMedicalHistory: ["T2DM (12 years)", "CKD stage 3b", "HTN", "Diabetic nephropathy"],
    medications: ["Metformin 1000 mg BID", "Ramipril 10 mg daily", "Atorvastatin 40 mg"],
    comorbidities: ["CKD stage 3b (eGFR 38)"],
    correctAnswer: {
      medication: "SGLT2 Inhibitor (Canagliflozin, Dapagliflozin, or Empagliflozin)",
      dosing: {
        canagliflozin: "100 mg PO once daily (may increase to 300 mg if eGFR allows)",
        dapagliflozin: "10 mg PO once daily",
        empagliflozin: "10 mg PO once daily (may increase to 25 mg)",
      },
      immediateAction: "REDUCE or DISCONTINUE Metformin (eGFR 30-44: reduce dose; eGFR <30: discontinue)",
      rationale: [
        "SGLT2i slows CKD progression and reduces albuminuria (CREDENCE, DAPA-CKD trials)",
        "Reduces eGFR decline by ~40%",
        "Cardiovascular and renal protection",
        "Safe to use in CKD (even eGFR >20)",
        "Modest glucose-lowering (0.5-1% HbA1c reduction)",
        "Metformin contraindicated or requires dose reduction at eGFR <45",
      ],
      alternatives: ["DPP-4i (linagliptin 5 mg daily - no renal dose adjustment needed)", "GLP-1 RA (acceptable, renal dosing may apply)"],
      monitoring: [
        "Annual ACR screening to track albuminuria",
        "eGFR every 3-6 months (monitor CKD progression)",
        "Recheck HbA1c in 3 months",
        "Potassium levels (ACEi + CKD risk for hyperkalemia)",
        "Blood pressure control (<130/80 mmHg)",
      ],
      lifestyle: [
        "Protein intake moderation if CKD stage 3b+ (0.8 g/kg/day)",
        "Sodium restriction (<2g/day)",
        "Blood pressure control with ACEi/ARB",
        "Smoking cessation",
        "Regular exercise as tolerated",
      ],
    },
    contraindications: {
      critical: ["Metformin at current dose (eGFR 38 - reduce or discontinue)"],
      wrong: ["Sulfonylurea (higher risk in CKD due to prolonged half-life)", "TZD (fluid retention, less renal benefit)"],
    },
    pendletonFeedback: {
      whatWentWell: [
        "Recognized SGLT2i as preferred agent for CKD + T2DM",
        "Identified need to adjust metformin dose due to eGFR",
        "Understood renal protection beyond glucose control",
      ],
      whatCanImprove: [
        "Cite CREDENCE or DAPA-CKD trial showing 40% reduction in eGFR decline",
        "Remember metformin dosing: reduce if eGFR 30-44, stop if <30",
        "Consider ACR monitoring to track albuminuria improvement",
      ],
    },
  },

  // Scenario 5: Obesity/Weight-Driven Case
  obesity_weight_loss: {
    id: "OB-001",
    category: "Obesity with T2DM",
    demographics: {
      age: 45,
      sex: "Female",
      ethnicity: "Hispanic",
      occupation: "Administrative assistant",
      location: "Scarborough, Ontario",
    },
    presentation: {
      chiefComplaint: "Seeking better glucose control and significant weight loss",
      hpi:
        "45-year-old female with T2DM (3-year history) and obesity (BMI 38), currently on metformin 1000 mg BID. HbA1c 8.9%, frustrated with weight gain despite diet attempts. Motivated for weight loss to improve overall health and diabetes control.",
      physicalExam: {
        vitals: "BP 138/86 mmHg, HR 78 bpm, BMI 38, Weight 230 lbs",
        general: "Obese, otherwise well-appearing",
      },
      labs: {
        hba1c: 8.9,
        fastingGlucose: 188,
        egfr: 92,
        creatinine: 0.8,
        ldl: 3.5,
        triglycerides: 2.8,
        alt: 48,
      },
    },
    pastMedicalHistory: ["T2DM (3 years)", "Obesity (BMI 38)", "Pre-hypertension", "NAFLD"],
    medications: ["Metformin 1000 mg BID"],
    comorbidities: ["Obesity"],
    correctAnswer: {
      medication: "GLP-1 Receptor Agonist (Semaglutide preferred) or Tirzepatide",
      dosing: {
        semaglutide: "Start 0.25 mg SC weekly x 4 weeks → 0.5 mg weekly → 1 mg weekly (or higher dosing for obesity: 2.4 mg weekly)",
        tirzepatide: "Start 2.5 mg SC weekly → increase every 4 weeks (5 mg → 10 mg → 15 mg max)",
        oral_semaglutide: "3 mg PO daily x 30 days → 7 mg daily → 14 mg daily",
      },
      rationale: [
        "Strongest weight loss medications for T2DM (10-15% body weight loss)",
        "HbA1c reduction: 1.5-2% (tirzepatide > semaglutide)",
        "Dual GIP/GLP-1 agonism (tirzepatide) offers superior weight loss",
        "Low hypoglycemia risk (glucose-dependent insulin secretion)",
        "Addresses both glycemic control and obesity",
        "Continue metformin for additive glucose-lowering",
      ],
      alternatives: ["SGLT2i (modest weight loss 2-4 lbs, less effective than GLP-1 RA for obesity)"],
      avoidMedications: ["Sulfonylureas (weight gain)", "Insulin (weight gain)", "TZD (weight gain)"],
      monitoring: [
        "Weight tracking (expect 10-15 lb loss over 6 months)",
        "HbA1c in 3 months",
        "GI side effects (nausea, vomiting - titrate slowly)",
        "Blood pressure (may decrease with weight loss)",
      ],
      lifestyle: [
        "Calorie reduction (500-750 kcal/day deficit)",
        "Dietitian referral for structured weight-loss program",
        "Resistance training 2-3x/week (preserve muscle mass)",
        "Aerobic exercise ≥150 min/week",
        "Behavioral therapy or weight management program",
      ],
    },
    pendletonFeedback: {
      whatWentWell: [
        "Chose GLP-1 RA for maximum weight loss benefit",
        "Recognized obesity as primary driver for medication choice",
        "Avoided weight-gain agents (SU, insulin, TZD)",
      ],
      whatCanImprove: [
        "Consider tirzepatide (dual GIP/GLP-1) for superior weight loss vs semaglutide",
        "Remember to titrate slowly to minimize GI side effects",
        "Counsel on realistic expectations: 10-15% weight loss over 6-12 months",
      ],
    },
  },

  // Additional scenarios can be added here for:
  // - Hypoglycemia risk (elderly, irregular meals)
  // - Severe hyperglycemia (HbA1c >10%)
  // - Hypertension + Diabetes
  // - Dyslipidemia + Diabetes
  // - Neuropathy
  // - Social determinants of health barriers
};

/**
 * Scenario progression templates for Level 3
 * After initial prescription, scenarios evolve to test long-term management
 */
export const SCENARIO_PROGRESSIONS = {
  followUp3Months: {
    prompts: [
      "Patient returns after 3 months on initial therapy. Labs show HbA1c 7.2%, no side effects. What is your next step?",
      "Patient reports GI side effects (nausea) on current medication. HbA1c improved to 7.5%. How do you manage?",
      "Patient's HbA1c remains 8.5% despite adherence to initial therapy. What do you add or change?",
    ],
  },
  longTermManagement: {
    prompts: [
      "Patient on SGLT2i for 6 months, now presenting with genital mycotic infection. How do you counsel and manage?",
      "Patient's eGFR declined from 72 to 48 over 12 months. Current medications include metformin. What changes?",
      "Patient reports hypoglycemic episodes (BG 3.2 mmol/L) twice in past month. Currently on SU + metformin. Action?",
    ],
  },
  comorbidityProgression: {
    prompts: [
      "Patient develops new-onset angina, coronary angiography shows 70% LAD stenosis. Currently on metformin + DPP-4i. Medication changes?",
      "Echo shows new HFrEF (EF 35%), patient on metformin + pioglitazone. Immediate action?",
      "Labs show eGFR decline to 28, ACR 680. Patient on metformin + glimepiride. Changes?",
    ],
  },
};

export default PATIENT_SCENARIOS;
