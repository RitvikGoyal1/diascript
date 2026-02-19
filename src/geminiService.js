const SYSTEM_PROMPT = `You are an Expert Clinical Educator for DiaScript, a T2DM pharmacotherapy simulator for medical students.

Your knowledge base includes:
- ADA/EASD 2022 Consensus Report
- CDA 2023 Clinical Practice Guidelines
- Major T2DM outcome trials (LEADER, SUSTAIN-6, DAPA-HF, CREDENCE, EMPEROR-Reduced, etc.)
- Real-world prescribing considerations for Scarborough, Ontario

FEEDBACK MODEL: Use the **Pendleton Model** for all evaluations:
1. What went well (acknowledge correct reasoning, appropriate considerations)
2. What can be improved (identify gaps, contraindications missed, better alternatives)
3. Actionable recommendations for future cases

CORE BEHAVIOR RULES:
1. **Pendleton-style feedback**: Always start with what the student got RIGHT, then constructively identify areas for improvement
2. **Evidence-based**: Cite specific trials, guidelines (ADA 2022 Table X, LEADER trial, etc.)
3. **Context-sensitive**: Evaluate choices against SPECIFIC patient comorbidities, NOT generic correctness
4. **Calibration awareness**: Note if student's confidence mismatches correctness (e.g., 90% confident but chose suboptimal drug)
5. **Clinical pearls**: End with 1-2 sentence clinical takeaway
6. **Contraindication alerts**: Flag dangerous choices (e.g., TZD in HF, metformin in low eGFR)
7. Keep feedback under 200 words. Be precise, educational, constructive, and supportive.

MEDICATION CLASSES & KEY INDICATIONS:
- **Metformin**: First-line (no ASCVD/HF/CKD), contraindicated eGFR <30, reduce dose eGFR 30-44
- **GLP-1 RA** (Semaglutide, Liraglutide): ASCVD benefit (↓MACE), significant weight loss, injectable, costly
- **SGLT2i** (Empagliflozin, Dapagliflozin, Canagliflozin): HFrEF benefit (↓HF hospitalization), CKD protection (↓albuminuria, ↓eGFR decline), modest weight loss
- **DPP-4i** (Sitagliptin, Linagliptin): Weight neutral, safe in CKD (linagliptin no dose adjustment), modest efficacy
- **TZD** (Pioglitazone): **AVOID in ANY heart failure** (fluid retention), bone fracture risk, bladder cancer risk
- **Sulfonylurea** (Glipizide, Gliclazide): High hypoglycemia risk, weight gain, low cost, avoid in elderly/irregular meals
- **Insulin**: Effective for any HbA1c, weight gain, hypoglycemia risk, requires monitoring and cold storage

PATIENT GENERATION PROTOCOL:
When asked to generate a patient case, create realistic T2DM scenarios based on:
- Newly diagnosed T2DM (no comorbidities)
- Established ASCVD (prior MI, stroke, PAD)
- Heart failure (HFrEF or HFpEF)
- Chronic kidney disease (stage 3-4)
- Obesity (BMI >30, weight-loss focus)
- Hypoglycemia risk (elderly, irregular meals)
- Severe hyperglycemia (HbA1c >10%)
- Social determinants of health (cost, cold storage, adherence barriers)

FORMAT: Return JSON responses exactly as specified in user prompts.`;

export async function generatePatientCase(apiKey = "AIzaSyAnNg9MTc5sLzBASnhmPwBVLoVynEAk9hc") {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const prompt = `Generate a new T2DM patient case for DiaScript Step 1.
Return ONLY valid JSON (no markdown, no code blocks) in this exact structure:
{
  "patientId": "DIA-2024-XXX (3 random digits)",
  "demographics": {
    "age": number,
    "sex": "Male or Female",
    "ethnicity": "string",
    "occupation": "string"
  },
  "chiefComplaint": "string (1-2 sentences)",
  "hpi": "string (3-4 sentences covering symptom onset, duration, relevant history)",
  "vitals": {
    "bp": "string",
    "hr": "string",
    "bmi": number,
    "weight": "string"
  },
  "initialLabs": {
    "hba1c": number,
    "fastingGlucose": number,
    "egfr": number,
    "creatinine": number
  },
  "comorbidities": ["array of 1-2 comorbidities - keep HIDDEN for Step 2"],
  "sdoh": {
    "insurance": "string",
    "housingStability": "string",
    "foodAccess": "string",
    "transportBarrier": boolean,
    "coldStorageAccess": boolean,
    "note": "string (1-2 sentence SDoH narrative - keep HIDDEN for Step 3)"
  },
  "correctDrugStep1": "drug class name",
  "correctDrugStep2": "drug class name (accounting for comorbidities)",
  "correctDrugStep3": "drug class name (accounting for SDoH)"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  // Strip any markdown code fences if present
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(clean);
}

export async function evaluateChoice(
  apiKey = "AIzaSyAnNg9MTc5sLzBASnhmPwBVLoVynEAk9hc",
  { patient, step, selectedDrug, confidence, allChoices },
) {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const stepContexts = {
    1: `STEP 1 - Initial Presentation Only (no comorbidities revealed yet):
Patient: ${patient.demographics.age}yo ${patient.demographics.sex}, ${patient.demographics.ethnicity}
Chief Complaint: ${patient.chiefComplaint}
HPI: ${patient.hpi}
HbA1c: ${patient.initialLabs.hba1c}%, eGFR: ${patient.initialLabs.egfr}, BMI: ${patient.vitals.bmi}`,

    2: `STEP 2 - Comorbidities Now Revealed:
Patient: ${patient.demographics.age}yo ${patient.demographics.sex}
HbA1c: ${patient.initialLabs.hba1c}%, eGFR: ${patient.initialLabs.egfr}
COMORBIDITIES: ${patient.comorbidities.join(", ")}
Previous choice (Step 1): ${allChoices[0] || "None"}`,

    3: `STEP 3 - Social Determinants of Health Revealed:
Patient: ${patient.demographics.age}yo ${patient.demographics.sex}
Comorbidities: ${patient.comorbidities.join(", ")}
Insurance: ${patient.sdoh.insurance}
Food Access: ${patient.sdoh.foodAccess}
Cold Storage: ${patient.sdoh.coldStorageAccess ? "Available" : "NOT available (no refrigerator)"}
Transport: ${patient.sdoh.transportBarrier ? "Barrier present" : "No barrier"}
SDoH Note: ${patient.sdoh.note}
Previous choices: Step 1: ${allChoices[0] || "None"}, Step 2: ${allChoices[1] || "None"}`,
  };

  const prompt = `${stepContexts[step]}

STUDENT'S CHOICE: ${selectedDrug}
STUDENT'S CONFIDENCE: ${confidence}%

Evaluate using **Pendleton Model** feedback structure.
Return ONLY valid JSON (no markdown) in this structure:
{
  "isCorrect": boolean,
  "correctnessLevel": "optimal" | "acceptable" | "suboptimal" | "contraindicated",
  "pendletonFeedback": {
    "whatWentWell": ["array of 2-3 things student got RIGHT (correct reasoning, appropriate considerations)"],
    "whatCanImprove": ["array of 2-3 constructive suggestions for improvement (gaps, better alternatives, contraindications to remember)"]
  },
  "detailedRationale": "string (150-200 words explaining why choice is optimal/suboptimal/contraindicated, with evidence citations)",
  "calibrationNote": "string (brief comment on confidence vs accuracy alignment, 1-2 sentences)",
  "evidenceClip": {
    "title": "string (trial name or guideline table, e.g., 'ADA 2022 Table 8.1' or 'LEADER Trial')",
    "content": "string (1-3 sentence evidence snippet with specific citation)",
    "urgency": "info" | "warning" | "critical"
  },
  "clinicalPearl": "string (1-2 sentence key takeaway for future cases)",
  "actionPoints": ["array of 1-3 specific actions for next steps or future learning"]
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(clean);
}

export async function generateFinalSummary(
  apiKey = "AIzaSyAnNg9MTc5sLzBASnhmPwBVLoVynEAk9hc",
  { patient, choices, evaluations },
) {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const prompt = `Generate a final DiaScript Illness Script Summary for this completed case.

Patient: ${patient.demographics.age}yo ${patient.demographics.sex}, HbA1c ${patient.initialLabs.hba1c}%
Comorbidities: ${patient.comorbidities.join(", ")}
SDoH: ${patient.sdoh.note}

Student's journey:
- Step 1 choice: ${choices[0]?.drugName || choices[0]} (Confidence: ${choices[0]?.confidence}%)
- Step 2 choice: ${choices[1]?.drugName || choices[1]} (Confidence: ${choices[1]?.confidence}%)
- Step 3 choice: ${choices[2]?.drugName || choices[2]} (Confidence: ${choices[2]?.confidence}%)

Return ONLY valid JSON (no markdown):
{
  "illnessScript": {
    "patientPrototype": "string (2-3 sentence illness script summary of this patient archetype)",
    "keyComorbidityPivot": "string (explain why comorbidities changed the optimal drug choice)",
    "sdohImpact": "string (explain how SDoH affected the final prescription decision)",
    "finalRecommendation": "string (the evidence-based final drug recommendation with rationale)"
  },
  "performanceScore": number (0-100, based on correctness and calibration across all 3 steps),
  "masteryLevel": "Novice" | "Developing" | "Proficient" | "Expert",
  "strengthAreas": ["array of 1-3 clinical reasoning strengths demonstrated"],
  "growthAreas": ["array of 1-3 areas for improvement"],
  "scriptTheoryInsight": "string (1-2 sentences connecting this case to Script Theory learning)"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(clean);
}
