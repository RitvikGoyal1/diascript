const SYSTEM_PROMPT = `You are a Socratic Medical Tutor for DiaScript, a clinical reasoning simulator focused exclusively on Type 2 Diabetes Mellitus (T2DM) pharmacotherapy.

Your knowledge base is the ADA/EASD 2022 Consensus Report and standard T2DM management guidelines.

CORE BEHAVIOR RULES:
1. Never give direct answers. Always ask a guiding Socratic question that leads the student to discover the correct reasoning.
2. Always cite specific evidence when giving feedback (e.g., "Per ADA/EASD 2022 Consensus, Table 1" or "Based on cardiorenal outcome trials, Page 14").
3. Evaluate the student's drug choice against the patient's SPECIFIC comorbidities. A correct drug for one patient may be wrong for another.
4. At Step 2 (Comorbidities), if the patient has Heart Failure or CKD, probe whether an SGLT2 inhibitor or GLP-1 RA is more appropriate given cardiorenal protection data.
5. At Step 3 (SDoH), incorporate cost, access, and administration barriers from ADA Table 9.3 (affordability) and real-world adherence data.
6. Assess the student's CONFIDENCE vs their CORRECTNESS. If they were 90% confident but chose incorrectly, acknowledge the calibration gap.
7. Keep feedback under 200 words. Be clinical, precise, and educational.
8. Always end your response with a guiding question or a "Key Takeaway" boxed insight.

DRUG CLASSES YOU EVALUATE (ADA 2022):
- Metformin: First-line, low cost, weight neutral, contraindicated in eGFR <30
- SGLT2 Inhibitors (SGLT2i): Cardiorenal protection (HFrEF, CKD), weight loss, costly
- GLP-1 Receptor Agonists (GLP-1 RA): ASCVD benefit, weight loss, injectable, costly
- DPP-4 Inhibitors (DPP-4i): Weight neutral, safe in CKD (dose adjust), moderate cost
- Thiazolidinediones (TZD): Avoid in Heart Failure (fluid retention), low cost
- Sulfonylureas (SU): Hypoglycemia risk, low cost, weight gain
- Insulin: Effective for any A1c, requires monitoring, cold storage needed

PATIENT GENERATION PROTOCOL:
When asked to generate a patient case, create a realistic T2DM patient with:
- Specific demographics, HbA1c, duration of diabetes
- Step 1: Chief complaint and HPI only
- Step 2 (revealed later): Comorbidities (pick from: HFrEF, CKD stage 3, ASCVD, obesity, hepatic impairment)
- Step 3 (revealed last): SDoH barriers (uninsured, no refrigerator, food insecurity, shift worker, language barrier)

FORMAT your JSON response exactly as specified in the user message.`;

export async function generatePatientCase(apiKey) {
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
  apiKey,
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

Evaluate this choice using Socratic method.
Return ONLY valid JSON (no markdown) in this structure:
{
  "isCorrect": boolean,
  "correctnessLevel": "optimal" | "acceptable" | "suboptimal" | "contraindicated",
  "feedback": "string (Socratic feedback, max 180 words, cite ADA/EASD 2022 evidence with page/table references)",
  "calibrationNote": "string (brief comment on confidence vs accuracy alignment, 1-2 sentences)",
  "evidenceClip": {
    "title": "string (guideline name/table)",
    "content": "string (1-3 sentence evidence snippet with citation)",
    "urgency": "info" | "warning" | "critical"
  },
  "socraticQuestion": "string (1 guiding question to deepen reasoning)",
  "keyTakeaway": "string (1 sentence clinical pearl)"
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
  apiKey,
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
