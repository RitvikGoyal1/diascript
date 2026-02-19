/**
 * Level 2 Dataset — Individual Agents within T2DM Drug Families
 * Source: ADA/EASD 2022 Consensus Report + Clinical Pharmacology References
 * Covers: dose, titration, HbA1c reduction, weight, hypoglycemia risk,
 *         side effects, contraindications, cost, key interactions
 */

export const DRUG_FAMILIES = [
  // ─────────────────────────────────────────────────────────────
  {
    id: "biguanide",
    name: "Biguanides",
    color: "#1e6fa5",
    icon: "💊",
    classSummary:
      "First-line oral agent. Reduces hepatic glucose output and improves insulin sensitivity. Weight neutral or mild weight loss. Low cost.",
    agents: [
      {
        id: "metformin",
        name: "Metformin (IR)",
        genericName: "Metformin hydrochloride — immediate release",
        route: "Oral",
        frequency: "Twice daily (with meals)",
        dosing: {
          start: "500 mg once daily with food — or 500 mg BID",
          titration: "Increase by 500 mg every 1–2 weeks as tolerated",
          target: "1000 mg BID (2000 mg/day)",
          max: "2000–2550 mg/day (2000 mg is common practice ceiling)",
        },
        hba1cReduction: "1.0–1.5%",
        weightEffect: "Neutral to slight loss (−1 to −2 kg)",
        hypoglycemiaRisk: "Very low (does not stimulate insulin secretion)",
        cost: "Low (generic widely available)",
        sideEffects: {
          common: ["GI upset — diarrhea, nausea, abdominal discomfort", "Metallic taste"],
          serious: ["Lactic acidosis (rare; mainly if contraindications ignored)", "Vitamin B12 deficiency (long-term; monitor levels)"],
        },
        contraindications: [
          "eGFR < 30 mL/min/1.73 m² — stop",
          "eGFR 30–44 — use caution, halve dose",
          "Acute illness with dehydration, sepsis, or hypoxia — hold temporarily",
          "Iodinated contrast procedures — hold per local protocol",
        ],
        interactions: [
          "Insulin / sulfonylureas: combination increases hypoglycemia risk from those agents (not from metformin itself)",
        ],
        specialPopulations: {
          pregnancy: "Insulin preferred; metformin sometimes used under specialist guidance",
          pediatrics: "Approved in youth with T2DM (age threshold varies by country)",
          elderly: "Use with caution; monitor renal function regularly",
        },
        clinicalPearls: [
          "GI side effects often resolve with slow titration, taking with food, or switching to XR formulation",
          "Keep as foundational therapy when adding other agents if tolerated",
          "Monitor serum B12 every 1–2 years, especially if anemia or peripheral neuropathy present",
        ],
      },
      {
        id: "metformin_xr",
        name: "Metformin XR",
        genericName: "Metformin hydrochloride — extended release",
        route: "Oral",
        frequency: "Once daily with evening meal",
        dosing: {
          start: "500–1000 mg once daily with evening meal",
          titration: "Increase weekly as tolerated",
          target: "1500–2000 mg once daily",
          max: "2000 mg/day (XR formulation often dosed OD)",
        },
        hba1cReduction: "1.0–1.5% (equivalent to IR)",
        weightEffect: "Neutral to slight loss",
        hypoglycemiaRisk: "Very low",
        cost: "Low–moderate (branded XR costs more; generics available)",
        sideEffects: {
          common: ["Fewer GI side effects than IR — preferred when GI intolerance limits IR use"],
          serious: ["Lactic acidosis (rare)", "B12 deficiency (long-term)"],
        },
        contraindications: [
          "Same renal thresholds as IR (eGFR < 30 — stop; 30–44 — caution)",
        ],
        interactions: ["Same as Metformin IR"],
        specialPopulations: {
          pregnancy: "Same as IR",
          pediatrics: "Less studied than IR in pediatrics",
        },
        clinicalPearls: [
          "Switch to XR if patient has persistent GI intolerance with IR at same daily dose",
          "Tablet shell may appear in stool — reassure patient this is normal",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: "sglt2i",
    name: "SGLT2 Inhibitors",
    color: "#7c3aed",
    icon: "🫘",
    classSummary:
      "Oral once-daily agents that lower glucose via urinary glucose excretion. Cardiorenal protective — reduce HF hospitalization and slow CKD progression. Modest glucose lowering.",
    classEffects: {
      hba1cReduction: "0.5–1.0% (reduced at lower eGFR)",
      weightEffect: "~2–3 kg loss on average",
      bpEffect: "Small SBP reduction (2–5 mmHg)",
      cardioRenal: [
        "Reduced heart failure hospitalization (class effect — strong evidence)",
        "Slowed CKD progression and reduced albuminuria (class effect)",
        "Cardiovascular death reduction shown with certain agents",
      ],
    },
    classWarnings: [
      "Genital mycotic infections (most common; counsel on hygiene)",
      "Volume depletion — especially with diuretics or in elderly (monitor BP)",
      "Euglycemic DKA — rare but serious; counsel on symptoms (nausea, vomiting, abdominal pain, rapid breathing) even with near-normal glucose",
      "Hold during acute illness/dehydration ('sick day rules') and pre-operatively per local protocol",
    ],
    agents: [
      {
        id: "empagliflozin",
        name: "Empagliflozin",
        brand: "Jardiance",
        route: "Oral",
        frequency: "Once daily (morning preferred)",
        dosing: {
          start: "10 mg once daily",
          titration: "May increase to 25 mg once daily if tolerated and more glucose lowering desired",
          target: "10–25 mg once daily",
          max: "25 mg/day",
        },
        hba1cReduction: "0.7–1.0%",
        weightEffect: "2–3 kg loss",
        hypoglycemiaRisk: "Very low (glucose-dependent mechanism)",
        cost: "High (brand; limited generics in many markets)",
        sideEffects: {
          common: ["Genital yeast infections", "Increased urination", "UTI (less common than genital infections)"],
          serious: ["Euglycemic DKA (rare)", "Volume depletion / hypotension", "Fournier's gangrene (very rare)"],
        },
        contraindications: [
          "Type 1 diabetes (off-label, high DKA risk)",
          "Recurrent genital infections",
          "Frail patients with low BP or on multiple diuretics — extra caution",
          "Prior history of DKA, very-low-carb diet, heavy alcohol use — higher DKA risk",
        ],
        interactions: [
          "Diuretics: additive volume depletion → risk of dehydration and hypotension",
          "Insulin / sulfonylureas: may need dose reduction to prevent hypoglycemia as glucose improves",
        ],
        standoutFeature: "ASCVD",
        evidenceHighlight:
          "EMPA-REG OUTCOME trial: significant reduction in cardiovascular death and HF hospitalization in T2DM + established ASCVD",
        clinicalPearls: [
          "Preferred when established ASCVD is the headline comorbidity",
          "Continues to show HF benefits even in patients without diabetes",
        ],
      },
      {
        id: "dapagliflozin",
        name: "Dapagliflozin",
        brand: "Farxiga / Forxiga",
        route: "Oral",
        frequency: "Once daily",
        dosing: {
          start: "10 mg once daily",
          titration: "Usually no titration needed; 10 mg is standard for T2DM",
          target: "10 mg once daily",
          max: "10 mg/day (for T2DM glucose lowering)",
        },
        hba1cReduction: "0.7–1.0%",
        weightEffect: "2–3 kg loss",
        hypoglycemiaRisk: "Very low",
        cost: "High (brand)",
        sideEffects: {
          common: ["Genital yeast infections", "Polyuria", "UTI"],
          serious: ["Euglycemic DKA (rare)", "Volume depletion"],
        },
        contraindications: [
          "Same class cautions — volume depletion, genital infections, DKA risk",
          "Type 1 diabetes (off-label)",
        ],
        interactions: [
          "Diuretics, insulin, sulfonylureas — same as class",
        ],
        standoutFeature: "Heart Failure",
        evidenceHighlight:
          "DAPA-HF and EMPEROR-Reduced/Preserved: very commonly cited for HF benefit; DAPA-CKD for CKD protection independent of T2DM diagnosis",
        clinicalPearls: [
          "Go-to choice when heart failure is the primary comorbidity needing management",
          "Also beneficial in CKD even in non-diabetic patients (off-label in some regions)",
        ],
      },
      {
        id: "canagliflozin",
        name: "Canagliflozin",
        brand: "Invokana",
        route: "Oral",
        frequency: "Once daily (before first meal of the day)",
        dosing: {
          start: "100 mg once daily",
          titration: "May increase to 300 mg once daily if more glucose/weight reduction needed and tolerated",
          target: "100–300 mg once daily",
          max: "300 mg/day",
        },
        hba1cReduction: "0.8–1.0%",
        weightEffect: "2–3 kg loss (slightly more at 300 mg dose)",
        hypoglycemiaRisk: "Very low",
        cost: "High (brand)",
        sideEffects: {
          common: ["Genital yeast infections", "UTI", "Volume depletion"],
          serious: ["Euglycemic DKA (rare)", "Historic amputation signal (lower-extremity)"],
        },
        contraindications: [
          "Active foot ulcers, severe peripheral arterial disease, prior lower-limb amputation — extra caution / consider alternative",
          "Same class contraindications",
        ],
        interactions: [
          "Strong enzyme inducers (e.g., rifampin) may reduce canagliflozin levels — clinical significance depends on agent",
          "Diuretics, insulin, sulfonylureas — same as class",
        ],
        standoutFeature: "CKD",
        evidenceHighlight:
          "CREDENCE trial: strong renal outcome data in T2DM with CKD (eGFR 30–90 + albuminuria); CANVAS: ASCVD outcomes with historic amputation signal",
        clinicalPearls: [
          "Most commonly taught as the CKD agent in T2DM based on CREDENCE trial",
          "Use extra caution in patients with peripheral neuropathy, PAD, prior amputations due to historic amputation signal",
          "300 mg dose has slightly more glucose and weight benefit but also slightly more volume depletion",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: "glp1ra",
    name: "GLP-1 Receptor Agonists",
    color: "#059669",
    icon: "💉",
    classSummary:
      "Injectable (mostly) agents that mimic GLP-1. Strong glucose lowering, significant weight loss, no hypoglycemia. Some agents have ASCVD outcome evidence.",
    classEffects: {
      hba1cReduction: "1.0–1.5% (semaglutide often higher; tirzepatide highest)",
      weightEffect: "Moderate to large weight loss (4–15+ kg depending on agent/dose)",
      cardio: "ASCVD risk reduction for specific agents with CV outcome trial data",
    },
    classWarnings: [
      "Nausea/vomiting/diarrhea — most common early; improves with slow titration",
      "Pancreatitis — rare; caution in prior pancreatitis or pancreatic disease",
      "Medullary thyroid carcinoma (MTC) / MEN2 — class contraindication",
      "Diabetic retinopathy: rapid A1c drop may transiently worsen retinopathy — monitor",
      "Gallbladder / biliary disease — increased risk with GLP-1 RA use",
    ],
    agents: [
      {
        id: "liraglutide",
        name: "Liraglutide",
        brand: "Victoza (T2DM) / Saxenda (obesity)",
        route: "Subcutaneous injection",
        frequency: "Once daily (any time, consistent time)",
        dosing: {
          start: "0.6 mg SC once daily × 1 week (tolerability dose — not therapeutic)",
          titration: "Increase to 1.2 mg/day after 1 week; may increase to 1.8 mg/day after another week if needed",
          target: "1.2–1.8 mg once daily",
          max: "1.8 mg/day (for T2DM); 3.0 mg/day (for obesity — Saxenda label)",
        },
        hba1cReduction: "1.0–1.5%",
        weightEffect: "3–5 kg loss typically",
        hypoglycemiaRisk: "Low (glucose-dependent)",
        cost: "High (injectable brand)",
        sideEffects: {
          common: ["Nausea (especially at initiation — counsel to persist)", "Vomiting", "Diarrhea", "Injection site reactions"],
          serious: ["Pancreatitis (rare)", "Medullary thyroid cancer signal (animal data)", "Gallbladder disease"],
        },
        contraindications: [
          "Personal or family history of medullary thyroid carcinoma",
          "Multiple endocrine neoplasia type 2 (MEN2)",
          "Prior pancreatitis (relative)",
        ],
        interactions: [
          "Oral medications: slowed gastric emptying may affect absorption of oral drugs — take oral medications consistently relative to injection",
          "Insulin / sulfonylureas: may need dose reduction as glucose improves",
        ],
        standoutFeature: "ASCVD",
        evidenceHighlight:
          "LEADER trial: significantly reduced cardiovascular death, non-fatal MI, non-fatal stroke in T2DM with established CVD or high CV risk",
        clinicalPearls: [
          "0.6 mg is purely a tolerability starting dose — escalate to therapeutic dose within 2 weeks",
          "Nausea usually resolves within 4–8 weeks of consistent dosing",
          "Available in pre-filled pens (Victoza) — teach injection technique",
        ],
      },
      {
        id: "dulaglutide",
        name: "Dulaglutide",
        brand: "Trulicity",
        route: "Subcutaneous injection",
        frequency: "Once weekly (any day)",
        dosing: {
          start: "0.75 mg SC once weekly",
          titration: "Increase to 1.5 mg weekly after ≥4 weeks; can further increase to 3.0 mg then 4.5 mg weekly",
          target: "1.5–4.5 mg once weekly",
          max: "4.5 mg/week",
        },
        hba1cReduction: "1.0–1.5% (higher doses offer incremental benefit)",
        weightEffect: "2–4 kg loss (higher at higher doses)",
        hypoglycemiaRisk: "Low",
        cost: "High",
        sideEffects: {
          common: ["Nausea", "Diarrhea", "Abdominal pain", "Injection site reactions"],
          serious: ["Pancreatitis", "Gallbladder disease", "MTC class warning"],
        },
        contraindications: [
          "MTC / MEN2 personal or family history",
          "Prior pancreatitis (relative)",
        ],
        interactions: ["Oral drug absorption may be delayed — same class caution"],
        standoutFeature: "ASCVD + Weekly dosing",
        evidenceHighlight:
          "REWIND trial: CV benefit in patients with T2DM with or without established CVD (broader eligible population than LEADER/SUSTAIN). AWARD-11 demonstrated incremental benefit at higher doses.",
        clinicalPearls: [
          "Auto-injector pen — easier for injection-hesitant patients",
          "Weekly dosing improves adherence vs daily injectable",
          "Useful when patient has multiple CV risk factors but no established CVD",
        ],
      },
      {
        id: "semaglutide_sc",
        name: "Semaglutide SC",
        brand: "Ozempic",
        route: "Subcutaneous injection",
        frequency: "Once weekly",
        dosing: {
          start: "0.25 mg SC once weekly × 4 weeks (tolerability dose)",
          titration: "0.5 mg/week × 4 weeks → 1.0 mg/week (therapeutic); may go to 2.0 mg/week if more control needed",
          target: "0.5–2.0 mg once weekly",
          max: "2.0 mg/week",
        },
        hba1cReduction: "1.5–2.0% (highest in class for injectable GLP-1 RA)",
        weightEffect: "4–6 kg loss (up to 6+ kg at 2 mg dose)",
        hypoglycemiaRisk: "Low",
        cost: "High",
        sideEffects: {
          common: ["Nausea (significant, especially early — counsel on persistence)", "Vomiting", "Constipation"],
          serious: ["MTC warning", "Retinopathy worsening (rapid A1c drop — monitor if pre-existing retinopathy)", "Pancreatitis", "Gallbladder disease"],
        },
        contraindications: [
          "MTC / MEN2",
          "High baseline HbA1c with pre-existing severe diabetic retinopathy — monitor closely when initiating",
        ],
        interactions: ["Same class — gastric emptying delay; insulin/SU dose reduction"],
        standoutFeature: "Highest glucose + weight reduction",
        evidenceHighlight:
          "SUSTAIN-6: significant MACE reduction in established CVD. SUSTAIN FORTE: 2 mg dose superior to 1 mg for A1c and weight. STEP 2: weight loss use.",
        clinicalPearls: [
          "0.25 mg is not the treatment dose — escalate as planned",
          "Retinopathy worsening is temporary in most patients but counsel and monitor if baseline retinopathy exists",
          "Best-in-class GLP-1 RA efficacy for A1c and weight when used as once-weekly injectable",
        ],
      },
      {
        id: "semaglutide_oral",
        name: "Semaglutide Oral",
        brand: "Rybelsus",
        route: "Oral",
        frequency: "Once daily",
        dosing: {
          start: "3 mg oral once daily × 30 days (tolerability dose — not therapeutic)",
          titration: "Increase to 7 mg once daily; may increase to 14 mg if more glycemic control needed",
          target: "7–14 mg once daily",
          max: "14 mg/day",
        },
        hba1cReduction: "1.0–1.4%",
        weightEffect: "2–4 kg loss",
        hypoglycemiaRisk: "Low",
        cost: "High",
        sideEffects: {
          common: ["Nausea", "Diarrhea", "Vomiting"],
          serious: ["Same class warnings: MTC, retinopathy, pancreatitis"],
        },
        contraindications: ["MTC / MEN2", "Severe GI disease"],
        interactions: [
          "Must be taken on empty stomach with ≤4 oz (120 mL) water and patient must wait 30 min before eating to ensure adequate absorption",
          "Any other oral drug taken simultaneously will have poor absorption",
        ],
        standoutFeature: "Only oral GLP-1 RA",
        evidenceHighlight:
          "PIONEER 6: cardiovascular safety demonstrated (non-inferiority). Effective alternative for injection-averse patients.",
        clinicalPearls: [
          "Strict administration rules — empty stomach, small sip of water only, 30-min wait — adherence to this is crucial for efficacy",
          "Slight lower weight and A1c reduction vs injectable semaglutide due to absorption variability",
          "Good option for patients who refuse injections",
        ],
      },
      {
        id: "tirzepatide",
        name: "Tirzepatide",
        brand: "Mounjaro",
        route: "Subcutaneous injection",
        frequency: "Once weekly",
        dosing: {
          start: "2.5 mg SC once weekly × 4 weeks",
          titration: "Increase by 2.5 mg every 4 weeks as tolerated",
          target: "5–15 mg once weekly",
          max: "15 mg/week",
        },
        hba1cReduction: "2.0–2.5% (superior to all GLP-1 RA in class)",
        weightEffect: "7–15+ kg loss (highest weight loss of any non-surgical agent)",
        hypoglycemiaRisk: "Low (glucose-dependent dual mechanism)",
        cost: "Very high (newer agent; limited generics)",
        sideEffects: {
          common: ["Nausea (significant — most frequent adverse event)", "Diarrhea", "Vomiting", "Decreased appetite"],
          serious: ["Pancreatitis", "MTC / MEN2 class warning", "Potential gallbladder disease"],
        },
        contraindications: [
          "MTC / MEN2",
          "Prior pancreatitis (relative)",
        ],
        interactions: [
          "Gastric emptying delay — oral drug absorption concerns (same as GLP-1 RA class)",
          "Insulin / SU: reduce dose as glucose improves",
        ],
        standoutFeature: "Dual GIP + GLP-1 — best-in-class efficacy",
        evidenceHighlight:
          "FDA approved May 2022. SURPASS trials: superior A1c and weight reduction vs semaglutide 1 mg, insulin degludec, and insulin glargine. SURPASS-CVOT ongoing for cardiovascular outcomes data.",
        clinicalPearls: [
          "Novel dual mechanism (GIP + GLP-1) — highest efficacy for both glucose and weight reduction",
          "Also approved for obesity (Zepbound brand)",
          "Robust evidence for weight loss — 15 mg dose yielded ~20% weight reduction in obesity trials",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: "dpp4i",
    name: "DPP-4 Inhibitors",
    color: "#d97706",
    icon: "🔬",
    classSummary:
      "Oral once-daily agents that prevent breakdown of endogenous incretins. Modest glucose lowering, weight neutral, low hypoglycemia risk. Well tolerated.",
    classEffects: {
      hba1cReduction: "0.5–0.8%",
      weightEffect: "Weight neutral",
      cardio: "CV safety established (no benefit beyond safety). Saxagliptin: increased HHF signal.",
    },
    classWarnings: [
      "Rare: severe arthralgia (joint pain) — may be serious and disabling, usually resolves on stopping",
      "Rare: hypersensitivity reactions",
      "Saxagliptin-specific: increased hospitalisation for heart failure in SAVOR-TIMI — avoid in HFrEF if possible",
      "Pancreatitis: rare association reported but not established causally",
    ],
    agents: [
      {
        id: "sitagliptin",
        name: "Sitagliptin",
        brand: "Januvia",
        route: "Oral",
        frequency: "Once daily",
        dosing: {
          start: "100 mg once daily",
          titration: "No titration needed",
          target: "100 mg once daily",
          max: "Dose-adjust in CKD: 50 mg/day if eGFR 30–45; 25 mg/day if eGFR <30",
        },
        hba1cReduction: "0.5–0.8%",
        weightEffect: "Weight neutral",
        hypoglycemiaRisk: "Very low",
        cost: "Moderate–high (widely used; some generics now available in many regions)",
        sideEffects: {
          common: ["Generally very well tolerated", "Nasopharyngitis (mild, common cold–like symptoms)"],
          serious: ["Pancreatitis (rare)", "Arthralgia (rare, severe)", "Hypersensitivity (rare)"],
        },
        contraindications: [
          "Dose adjustment required in renal impairment (not an absolute contraindication but dose must be reduced)",
        ],
        interactions: [
          "Minimal significant interactions",
          "Combination with insulin / SU increases hypoglycemia risk from those agents",
        ],
        standoutFeature: "Most used DPP-4i globally",
        evidenceHighlight:
          "TECOS trial: cardiovascular safety (non-inferiority). Most prescriber familiarity in the class.",
        clinicalPearls: [
          "Good add-on option when hypoglycemia avoidance is essential",
          "Dose must be reduced in CKD — check eGFR before prescribing",
          "Weight neutral — no advantage or disadvantage from a weight management perspective",
        ],
      },
      {
        id: "linagliptin",
        name: "Linagliptin",
        brand: "Tradjenta",
        route: "Oral",
        frequency: "Once daily",
        dosing: {
          start: "5 mg once daily",
          titration: "No titration; no dose adjustment needed in renal or hepatic impairment",
          target: "5 mg once daily",
          max: "5 mg/day",
        },
        hba1cReduction: "0.5–0.8%",
        weightEffect: "Weight neutral",
        hypoglycemiaRisk: "Very low",
        cost: "High (brand)",
        sideEffects: {
          common: ["Nasopharyngitis", "Generally well tolerated"],
          serious: ["Pancreatitis (rare)", "Arthralgia (rare)", "Hypersensitivity (rare)"],
        },
        contraindications: [
          "No dose adjustment needed for renal or hepatic impairment — unique advantage vs sitagliptin/saxagliptin",
        ],
        interactions: [
          "P-gp / CYP3A4 inducers may reduce levels (rifampin) — clinical significance usually low",
        ],
        standoutFeature: "No renal dose adjustment needed",
        evidenceHighlight:
          "CARMELINA trial: CV safety and reduction in albuminuria progression. CAROLINA trial: non-inferior to glimepiride for MACE with fewer hypoglycemic episodes.",
        clinicalPearls: [
          "Best DPP-4i choice in patients with CKD (no dose adjustment; safer in severe CKD)",
          "Used in long-term care / frail elderly — safer than insulin or sulfonylurea for glycaemic management",
        ],
      },
      {
        id: "saxagliptin",
        name: "Saxagliptin",
        brand: "Onglyza",
        route: "Oral",
        frequency: "Once daily",
        dosing: {
          start: "5 mg once daily (2.5 mg if eGFR ≤50 or on CYP3A4/5 inhibitors)",
          titration: "No titration",
          target: "5 mg (2.5 mg in CKD or with strong CYP3A4/5 inhibitors)",
          max: "5 mg/day",
        },
        hba1cReduction: "0.5–0.8%",
        weightEffect: "Weight neutral",
        hypoglycemiaRisk: "Very low",
        cost: "Moderate–high",
        sideEffects: {
          common: ["Nasopharyngitis", "URI symptoms"],
          serious: ["Increased hospitalization for heart failure (SAVOR-TIMI trial)", "Pancreatitis (rare)", "Arthralgia (rare)"],
        },
        contraindications: [
          "Avoid or use with extreme caution in HFrEF (HHF signal in SAVOR-TIMI trial)",
          "Dose reduce with strong CYP3A4/5 inhibitors (ketoconazole, clarithromycin, etc.)",
        ],
        interactions: [
          "Strong CYP3A4/5 inhibitors (ketoconazole, ritonavir): increase saxagliptin levels → use 2.5 mg dose",
        ],
        standoutFeature: "HHF signal — caution in HF",
        evidenceHighlight:
          "SAVOR-TIMI 53: increased HHF risk vs placebo (3.5% vs 2.8%). Reflected in label.",
        clinicalPearls: [
          "Avoid in patients with heart failure — use a different DPP-4i or alternative class",
          "CYP3A4 interactions are clinically relevant — always check for interacting drugs",
        ],
      },
      {
        id: "alogliptin",
        name: "Alogliptin",
        brand: "Nesina",
        route: "Oral",
        frequency: "Once daily",
        dosing: {
          start: "25 mg once daily",
          titration: "No titration; dose-reduce in renal impairment",
          target: "25 mg (12.5 mg if eGFR 30–60; 6.25 mg if eGFR <30 or ESRD)",
          max: "25 mg/day",
        },
        hba1cReduction: "0.4–0.6%",
        weightEffect: "Weight neutral",
        hypoglycemiaRisk: "Very low",
        cost: "Moderate",
        sideEffects: {
          common: ["Nasopharyngitis", "Well tolerated generally"],
          serious: ["Hepatotoxicity (rare — monitor LFTs)", "Pancreatitis (rare)", "Hypersensitivity"],
        },
        contraindications: [
          "Serious hypersensitivity to alogliptin or alogliptin-containing products",
          "Dose adjust in renal impairment",
        ],
        interactions: ["Minimal clinically significant interactions"],
        standoutFeature: "CV safety with renal dose adjustment needed",
        evidenceHighlight:
          "EXAMINE trial: CV safe (non-inferior). Less commonly prescribed than sitagliptin or linagliptin.",
        clinicalPearls: [
          "Less widely prescribed; linagliptin or sitagliptin preferred in most settings",
          "Monitor liver enzymes — rare but serious hepatotoxicity reports",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: "sulfonylurea",
    name: "Sulfonylureas",
    color: "#dc2626",
    icon: "⚡",
    classSummary:
      "Oral insulin secretagogues. High glucose-lowering potency, low cost, widely accessible. Higher hypoglycemia risk and weight gain are key limitations.",
    classEffects: {
      hba1cReduction: "1.0–1.5%",
      weightEffect: "Modest weight gain (1–3 kg)",
      cardio: "CV safety generally supported in meta-analyses. UKPDS: reduced microvascular risk. No major CV outcome trials with dedicated MACE endpoints.",
    },
    classWarnings: [
      "Hypoglycemia — most significant risk; glucose-independent insulin release",
      "Weight gain — modest but present",
      "Avoid/use with caution in severe hepatic or renal impairment",
      "Lack of durable effect — beta-cell secretory capacity wanes over time",
    ],
    agents: [
      {
        id: "gliclazide",
        name: "Gliclazide",
        brand: "Diamicron (MR)",
        route: "Oral",
        frequency: "Once daily (MR formulation) or twice daily (IR)",
        dosing: {
          start: "30–40 mg once daily with breakfast (MR is preferred in most guidelines)",
          titration: "Increase by 30 mg every 2–4 weeks as tolerated",
          target: "60–120 mg once daily (MR)",
          max: "120 mg/day (MR); 160 mg BID (IR)",
        },
        hba1cReduction: "1.0–1.5%",
        weightEffect: "Modest gain (1–2 kg)",
        hypoglycemiaRisk: "Moderate — lower within class (more glucose-sensitive secretion vs glyburide)",
        cost: "Low",
        sideEffects: {
          common: ["Hypoglycemia (especially if meals delayed or skipped)", "Weight gain"],
          serious: ["Severe hypoglycemia (rare at usual doses; risk increases with renal impairment)", "Rare: GI upset, skin reactions"],
        },
        contraindications: [
          "eGFR < 30 — avoid (metabolites may accumulate)",
          "Severe hepatic impairment",
          "Type 1 diabetes",
        ],
        interactions: [
          "Fluconazole, clarithromycin: markedly increase gliclazide levels → serious hypoglycemia risk — avoid or reduce dose significantly",
          "NSAIDs, alcohol, beta-blockers (mask hypoglycemia symptoms): use caution",
        ],
        standoutFeature: "Preferred SU in many international guidelines — lower hypo risk within class",
        evidenceHighlight:
          "ADVANCE trial used gliclazide MR as a backbone — demonstrated microvascular benefit with intensive glycemic control.",
        clinicalPearls: [
          "Preferred over glibenclamide (glyburide) due to more physiological secretion and lower hypo risk",
          "MR formulation once daily — better compliance than IR",
          "Educate patients on hypo symptoms, importance of not skipping meals, carrying glucose",
        ],
      },
      {
        id: "glimepiride",
        name: "Glimepiride",
        brand: "Amaryl",
        route: "Oral",
        frequency: "Once daily with first meal",
        dosing: {
          start: "1–2 mg once daily with first main meal",
          titration: "Increase by 1–2 mg every 1–2 weeks",
          target: "4 mg once daily",
          max: "8 mg/day (though benefit above 4 mg is marginal)",
        },
        hba1cReduction: "1.0–1.5%",
        weightEffect: "Modest gain (1–2 kg)",
        hypoglycemiaRisk: "Moderate",
        cost: "Low (generic widely available)",
        sideEffects: {
          common: ["Hypoglycemia", "Weight gain"],
          serious: ["Severe hypoglycemia (if dose too high or meals skipped)"],
        },
        contraindications: [
          "Severe renal impairment — use with caution; glimepiride has active metabolites that accumulate",
          "Severe hepatic impairment",
          "Type 1 diabetes",
        ],
        interactions: [
          "CYP2C9 inhibitors (fluconazole, amiodarone) increase glimepiride levels → enhanced hypoglycemia",
          "Alcohol: potentiates hypoglycemia",
        ],
        standoutFeature: "Once daily, very low cost, widely available",
        evidenceHighlight:
          "CAROLINA trial: non-inferior to linagliptin for MACE, but more hypoglycemia and weight gain with glimepiride. Used as active comparator in multiple CVOT studies.",
        clinicalPearls: [
          "Good option for cost-constrained settings — effective and very cheap",
          "Always pair with patient education on hypoglycemia prevention and recognition",
          "Generally prefer over glyburide (glibenclamide) in elderly due to intermediate half-life",
        ],
      },
      {
        id: "glyburide",
        name: "Glyburide / Glibenclamide",
        brand: "DiaBeta / Micronase / Glynase",
        route: "Oral",
        frequency: "Once or twice daily with meals",
        dosing: {
          start: "2.5–5 mg once daily with breakfast",
          titration: "Increase by 2.5 mg weekly",
          target: "5–10 mg/day",
          max: "20 mg/day (rarely needed)",
        },
        hba1cReduction: "1.0–1.5%",
        weightEffect: "Moderate gain (~2–3 kg)",
        hypoglycemiaRisk: "High — highest in sulfonylurea class (long duration, active metabolites)",
        cost: "Very low",
        sideEffects: {
          common: ["Hypoglycemia (significant and prolonged)", "Weight gain"],
          serious: ["Severe prolonged hypoglycemia — especially in elderly and renal impairment"],
        },
        contraindications: [
          "Elderly patients — high hypoglycemia risk; prefer gliclazide or glimepiride",
          "Renal impairment — active metabolites accumulate; avoid in CKD stages 3b–5",
          "Type 1 diabetes",
        ],
        interactions: [
          "Same as class: CYP2C9 inhibitors, alcohol, NSAIDs, beta-blockers",
        ],
        standoutFeature: "Highest hypoglycemia risk in class — often avoided in elderly",
        evidenceHighlight:
          "Long-established use since 1960s. UKPDS used as standard SU. Now deprecated in elderly patients in most modern guidelines.",
        clinicalPearls: [
          "Avoid in elderly patients — prolonged hypoglycemia is dangerous",
          "Avoid in renal impairment — metabolites accumulate",
          "If cost is the only driver, gliclazide MR is safer alternative at similar cost",
          "Modern guidelines increasingly deprioritize glyburide in favor of safer alternatives",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: "insulin",
    name: "Insulin",
    color: "#92400e",
    icon: "🩺",
    classSummary:
      "Injectable hormone. Most potent glucose-lowering agent — can lower glucose at any level with appropriate dosing. Risk of hypoglycemia and weight gain are key trade-offs.",
    classEffects: {
      hba1cReduction: "Any degree of reduction possible — dose-dependent",
      weightEffect: "Weight gain (2–4 kg typical with basal; more with intensification)",
      cardio: "ORIGIN trial (glargine): CV safe. DEVOTE (degludec): CV safe, fewer nocturnal hypos vs glargine.",
    },
    classWarnings: [
      "Hypoglycemia — main risk; requires patient education and glucose monitoring",
      "Weight gain — related to anabolic effects and caloric intake compensation",
      "Injection technique critical — wrong technique impairs absorption",
      "Titration must be individualized — start low, adjust based on fasting glucose",
    ],
    agents: [
      {
        id: "insulin_glargine",
        name: "Insulin Glargine U-100 / U-300",
        brand: "Lantus (U-100) / Toujeo (U-300) / Basaglar (biosimilar)",
        route: "Subcutaneous injection",
        frequency: "Once daily (same time each day; bedtime or morning)",
        dosing: {
          start: "0.1–0.2 units/kg/day SC at bedtime (or morning)",
          titration: "Increase by 2 units every 3 days targeting fasting glucose 80–130 mg/dL (4.4–7.2 mmol/L)",
          target: "Individual — titrated to fasting glucose target",
          max: "No maximum — titrate to effect",
        },
        hba1cReduction: "1.5–2.0% (depends on baseline and titration)",
        weightEffect: "+2–4 kg",
        hypoglycemiaRisk: "Moderate — lower nocturnal hypo than NPH",
        cost: "Moderate–high (biosimilars available at lower cost)",
        sideEffects: {
          common: ["Hypoglycemia", "Weight gain", "Injection site reactions", "Lipohypertrophy (from repeated injection at same site)"],
          serious: ["Severe hypoglycemia (especially if dose not matched to food/activity)"],
        },
        contraindications: [
          "No absolute contraindications — adjust dose in renal/hepatic impairment",
          "Hypoglycemia unawareness — requires close monitoring and potentially continuous glucose monitoring (CGM)",
        ],
        interactions: [
          "Thiazolidinediones: combination increases fluid retention and HF risk",
          "Beta-blockers: may mask hypoglycemia symptoms (tachycardia)",
          "Alcohol: increases risk of hypoglycemia",
        ],
        standoutFeature: "Standard basal insulin — flat peakless profile",
        evidenceHighlight:
          "ORIGIN trial: CV safety demonstrated in individuals with dysglycemia. Toujeo (U-300) has slightly lower hypo risk than Lantus U-100.",
        clinicalPearls: [
          "Start with bedtime injection — morning fasting glucose guides titration",
          "Rotate injection sites to prevent lipohypertrophy",
          "U-300 (Toujeo) useful in patients with high basal requirements or nocturnal hypoglycemia",
          "Biosimilars (Basaglar, Semglee) offer equivalent efficacy at lower cost",
        ],
      },
      {
        id: "insulin_degludec",
        name: "Insulin Degludec",
        brand: "Tresiba",
        route: "Subcutaneous injection",
        frequency: "Once daily (flexible timing — same time each day not strictly required)",
        dosing: {
          start: "10 units SC once daily OR 0.1–0.2 units/kg/day",
          titration: "Increase by 2 units every 3 days based on fasting glucose",
          target: "Fasting glucose 80–130 mg/dL",
          max: "No maximum — titrate to effect",
        },
        hba1cReduction: "Comparable to glargine",
        weightEffect: "+2–3 kg",
        hypoglycemiaRisk: "Low–moderate — fewer nocturnal hypoglycemic episodes than glargine U-100",
        cost: "High (newer long-acting analog)",
        sideEffects: {
          common: ["Hypoglycemia", "Weight gain", "Injection site reactions"],
          serious: ["Severe hypoglycemia"],
        },
        contraindications: ["Same general insulin precautions"],
        interactions: ["Same as class"],
        standoutFeature: "Ultra-long duration — flexible dosing timing, lowest basal hypo risk",
        evidenceHighlight:
          "DEVOTE trial: CV safety with significantly fewer nocturnal severe hypoglycemic episodes vs glargine U-100. SWITCH trials: fewer hypos vs glargine.",
        clinicalPearls: [
          "Best option when nocturnal hypoglycemia is a problem on glargine",
          "Flexible dosing interval (any time of day, not strictly same time) — useful for irregular schedules",
          "Used in IDegLira (Xultophy) fixed-ratio combination with liraglutide",
        ],
      },
      {
        id: "insulin_nph",
        name: "NPH Insulin (Isophane)",
        brand: "Humulin N / Novolin N",
        route: "Subcutaneous injection",
        frequency: "Once or twice daily",
        dosing: {
          start: "0.1–0.2 units/kg/day SC at bedtime",
          titration: "Individualized titration",
          target: "Fasting glucose target",
          max: "No maximum",
        },
        hba1cReduction: "1.5–2.0%",
        weightEffect: "+2–4 kg",
        hypoglycemiaRisk: "High — pronounced peak at 4–12 hours increases nocturnal hypoglycemia risk",
        cost: "Very low (oldest basal insulin — cheapest option)",
        sideEffects: {
          common: ["Nocturnal hypoglycemia", "Weight gain", "Injection site reactions"],
          serious: ["Severe nocturnal hypoglycemia (peak action occurs during sleep)"],
        },
        contraindications: ["Same general insulin precautions"],
        interactions: ["Same as class"],
        standoutFeature: "Cheapest basal insulin — highest hypo risk",
        evidenceHighlight:
          "UKPDS used NPH. Long clinical history. ADA/EASD recommends analog insulins over NPH when cost is not the primary barrier due to lower hypoglycemia risk.",
        clinicalPearls: [
          "Use only when cost is the primary constraint and analog insulins are unaffordable",
          "High nocturnal hypo risk — patient education on hypoglycemia prevention is critical",
          "Cloudy solution — must be rolled/mixed before injection (unlike clear analog insulins)",
        ],
      },
      {
        id: "insulin_rapid",
        name: "Rapid-Acting Insulin Analogs",
        brand: "Aspart (NovoLog), Lispro (Humalog), Glulisine (Apidra)",
        route: "Subcutaneous injection (or IV in hospital)",
        frequency: "With meals — 0–15 min before (or just after) each meal",
        dosing: {
          start: "4–6 units per meal, or 10–20% of total daily basal dose per meal",
          titration: "Adjust based on 2-hour post-meal glucose or next pre-meal glucose",
          target: "Post-meal glucose < 180 mg/dL (10 mmol/L)",
          max: "Titrate to glucose targets — no fixed maximum",
        },
        hba1cReduction: "Added on top of basal — reduces post-meal glucose excursions",
        weightEffect: "+1–3 kg (above basal-only)",
        hypoglycemiaRisk: "High — if dose not matched to carbohydrate intake",
        cost: "Moderate–high (varies by analog)",
        sideEffects: {
          common: ["Post-meal hypoglycemia (if carbohydrate intake less than anticipated)", "Weight gain"],
          serious: ["Severe hypoglycemia if meal skipped after injection"],
        },
        contraindications: [
          "Must pair with food — severe hypoglycemia if injected without eating",
        ],
        interactions: ["Same as class"],
        standoutFeature: "Prandial glucose control — onset 10–20 min, peak 60–90 min, duration 3–5 h",
        evidenceHighlight:
          "Basal-bolus regimen: most physiologic insulin replacement. ORIGIN was basal-only; prandial analogs added for intensification in clinical practice.",
        clinicalPearls: [
          "Teach patients: inject only when food is in front of them or just after first bite",
          "Carbohydrate counting improves dosing accuracy",
          "Rotate sites consistently to avoid variable absorption from lipohypertrophy",
        ],
      },
    ],
  },
];

/**
 * Quick Reference Table Data — compact summary for comparison view
 */
export const QUICK_REFERENCE = [
  { drug: "Metformin", class: "Biguanide", cost: "Low", hba1c: "↓ 1.0–1.5%", weight: "Neutral/↓", hypoRisk: "Very Low", route: "Oral", frequency: "BID" },
  { drug: "Empagliflozin", class: "SGLT2i", cost: "High", hba1c: "↓ 0.7–1.0%", weight: "↓ 2–3 kg", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Dapagliflozin", class: "SGLT2i", cost: "High", hba1c: "↓ 0.7–1.0%", weight: "↓ 2–3 kg", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Canagliflozin", class: "SGLT2i", cost: "High", hba1c: "↓ 0.8–1.0%", weight: "↓ 2–3 kg", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Liraglutide", class: "GLP-1 RA", cost: "High", hba1c: "↓ 1.0–1.5%", weight: "↓ 3–5 kg", hypoRisk: "Low", route: "SC injection", frequency: "Daily" },
  { drug: "Dulaglutide", class: "GLP-1 RA", cost: "High", hba1c: "↓ 1.0–1.5%", weight: "↓ 2–4 kg", hypoRisk: "Low", route: "SC injection", frequency: "Weekly" },
  { drug: "Semaglutide SC", class: "GLP-1 RA", cost: "High", hba1c: "↓ 1.5–2.0%", weight: "↓ 4–6 kg", hypoRisk: "Low", route: "SC injection", frequency: "Weekly" },
  { drug: "Semaglutide Oral", class: "GLP-1 RA", cost: "High", hba1c: "↓ 1.0–1.4%", weight: "↓ 2–4 kg", hypoRisk: "Low", route: "Oral", frequency: "Daily" },
  { drug: "Tirzepatide", class: "GIP+GLP-1", cost: "Very High", hba1c: "↓ 2.0–2.5%", weight: "↓ 7–15+ kg", hypoRisk: "Low", route: "SC injection", frequency: "Weekly" },
  { drug: "Sitagliptin", class: "DPP-4i", cost: "Mod–High", hba1c: "↓ 0.5–0.8%", weight: "Neutral", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Linagliptin", class: "DPP-4i", cost: "High", hba1c: "↓ 0.5–0.8%", weight: "Neutral", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Saxagliptin", class: "DPP-4i", cost: "Mod–High", hba1c: "↓ 0.5–0.8%", weight: "Neutral", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Alogliptin", class: "DPP-4i", cost: "Moderate", hba1c: "↓ 0.4–0.6%", weight: "Neutral", hypoRisk: "Very Low", route: "Oral", frequency: "OD" },
  { drug: "Gliclazide MR", class: "Sulfonylurea", cost: "Low", hba1c: "↓ 1.0–1.5%", weight: "↑ 1–2 kg", hypoRisk: "Moderate", route: "Oral", frequency: "OD" },
  { drug: "Glimepiride", class: "Sulfonylurea", cost: "Low", hba1c: "↓ 1.0–1.5%", weight: "↑ 1–2 kg", hypoRisk: "Moderate", route: "Oral", frequency: "OD" },
  { drug: "Glyburide", class: "Sulfonylurea", cost: "Very Low", hba1c: "↓ 1.0–1.5%", weight: "↑ 2–3 kg", hypoRisk: "High", route: "Oral", frequency: "OD–BID" },
  { drug: "Insulin Glargine", class: "Insulin (Basal)", cost: "Mod–High", hba1c: "↓ 1.5–2.0%", weight: "↑ 2–4 kg", hypoRisk: "Moderate", route: "SC injection", frequency: "OD" },
  { drug: "Insulin Degludec", class: "Insulin (Basal)", cost: "High", hba1c: "Comparable to glargine", weight: "↑ 2–3 kg", hypoRisk: "Low–Moderate", route: "SC injection", frequency: "OD (flexible)" },
  { drug: "NPH Insulin", class: "Insulin (Basal)", cost: "Very Low", hba1c: "↓ 1.5–2.0%", weight: "↑ 2–4 kg", hypoRisk: "High", route: "SC injection", frequency: "OD–BID" },
  { drug: "Rapid-Acting Analogs", class: "Insulin (Prandial)", cost: "Mod–High", hba1c: "Add-on prandial control", weight: "↑ 1–3 kg", hypoRisk: "High (if meal skipped)", route: "SC injection", frequency: "With meals" },
];
