async function withRetry(fn, maxAttempts = 4) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const is429 = err?.message?.includes("429") || err?.message?.includes("Resource exhausted") || err?.message?.includes("rate");
      if (is429 && attempt < maxAttempts) {
        const delay = attempt * 8000; // 8s, 16s, 24s
        await new Promise((res) => setTimeout(res, delay));
      } else {
        throw err;
      }
    }
  }
}

const SYSTEM_PROMPT = `You are a T2DM clinical pharmacotherapy educator for DiaScript, a medical student simulator.
Apply ADA/EASD 2022, CDA 2023 guidelines. Setting: Scarborough, Ontario (ODB/OHIP coverage).
Use Pendleton feedback: (1) what went well, (2) what to improve, (3) actionable steps.
Evaluate BOTH the drug choice AND the student's typed rationale. Cite trials (LEADER, CREDENCE, DAPA-HF, etc.) where relevant.
Flag contraindications (TZD+HF, metformin eGFR<30, glyburide in elderly). Note confidence miscalibration.
Return JSON exactly as specified. No markdown, no code blocks.`;

export async function generatePatientCase(apiKey = import.meta.env.VITE_GEMINI_KEY) {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const prompt = `Generate a realistic T2DM patient case for DiaScript Level 3.
Return ONLY valid JSON (no markdown, no code blocks) in this exact structure:
{
  "patientId": "DIA-2024-XXX (3 random digits)",
  "demographics": {
    "age": number,
    "sex": "Male or Female",
    "ethnicity": "string (be specific, e.g., South Asian, Caribbean, East Asian, Latin American, White)",
    "occupation": "string",
    "specialPopulationTags": ["array of relevant tags, e.g., Elderly, Pregnancy risk, Shift worker, Immigrant, etc."]
  },
  "socialHistory": {
    "smoking": "string (e.g., 20 pack-year history, quit 2012)",
    "alcohol": "string",
    "physicalActivity": "string",
    "diet": "string",
    "languages": "string (primary language; note if English is not primary)",
    "housingStability": "string",
    "foodAccess": "string",
    "coldStorageAccess": boolean,
    "insurance": "string (e.g., ODB-eligible, private plan, uninsured)",
    "transportBarrier": boolean,
    "sdohNote": "string (1-2 sentence realistic SDoH context for Scarborough, Ontario � only include if clinically relevant)"
  },
  "familyHistory": "string (relevant family history: T2DM, CAD, CKD, etc.)",
  "surgicalHistory": "string (relevant surgical history, or None)",
  "chiefComplaint": "string (1-2 sentences)",
  "hpi": "string (4-5 sentences: onset, duration, symptoms, relevant context)",
  "physicalExam": {
    "bp": "string",
    "hr": "string",
    "bmi": number,
    "weight": "string",
    "pertinentFindings": "string (1-2 sentence relevant exam findings, e.g., mild pedal edema, no foot ulcers, decreased sensation to monofilament)"
  },
  "initialLabs": {
    "hba1c": number,
    "fastingGlucose": number,
    "egfr": number,
    "creatinine": number,
    "urineMicroalbumin": "string (e.g., 45 mg/g � elevated; or Normal)",
    "ldl": number,
    "tsh": "string (e.g., Normal)"
  },
  "comorbidities": ["array of 1-3 comorbidities � HIDDEN, revealed at Step 2"],
  "followUpLabs": {
    "note": "3-month follow-up after initiating therapy",
    "hba1c": number,
    "egfr": number,
    "creatinine": number,
    "weight": "string",
    "sideEffectReport": "string (1-2 sentences describing any side effects or adherence issues the patient reports at follow-up)"
  },
  "correctDrugStep1": "drug class name (for initial presentation without comorbidities)",
  "correctDrugStep2": "drug class name (accounting for comorbidities � may be different)",
  "correctActionStep3": "string (describe what the student should do at 3-month follow-up: dose adjustment, add agent, continue, monitor)"
}`;

  const result = await withRetry(() => model.generateContent(prompt));
  const text = result.response.text().trim();
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(clean);
}

export async function evaluateChoice(
  apiKey = import.meta.env.VITE_GEMINI_KEY,
  { patient, step, selectedDrug, rationale, confidence, allChoices },
) {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const stepContexts = {
    1: `STEP 1 - Initial Presentation (comorbidities not yet revealed):
Patient: ${patient.demographics.age}yo ${patient.demographics.sex}, ${patient.demographics.ethnicity}
Occupation: ${patient.demographics.occupation}
Chief Complaint: ${patient.chiefComplaint}
HPI: ${patient.hpi}
Family History: ${patient.familyHistory || "Not provided"}
Physical Exam: BP ${patient.physicalExam?.bp || "N/A"}, BMI ${patient.physicalExam?.bmi || "N/A"}, ${patient.physicalExam?.pertinentFindings || ""}
HbA1c: ${patient.initialLabs.hba1c}%, Fasting glucose: ${patient.initialLabs.fastingGlucose} mmol/L, eGFR: ${patient.initialLabs.egfr}, Creatinine: ${patient.initialLabs.creatinine}
Task: Select initial antihyperglycemic therapy and explain your reasoning.`,

    2: `STEP 2 - Comorbidities Revealed:
Patient: ${patient.demographics.age}yo ${patient.demographics.sex}, ${patient.demographics.ethnicity}
HbA1c: ${patient.initialLabs.hba1c}%, eGFR: ${patient.initialLabs.egfr}, BMI: ${patient.physicalExam?.bmi || "N/A"}
COMORBIDITIES NOW REVEALED: ${patient.comorbidities?.join(", ")}
Urine microalbumin: ${patient.initialLabs.urineMicroalbumin || "Not reported"}
Social context: ${patient.socialHistory?.sdohNote || "None noted"}
Step 1 choice: ${allChoices[0] || "None"}
Task: Reconsider therapy in light of comorbidities. Does the patient need a specific drug class? Are any drugs contraindicated?`,

    3: `STEP 3 - 3-Month Follow-Up:
Patient: ${patient.demographics.age}yo ${patient.demographics.sex}
Original comorbidities: ${patient.comorbidities?.join(", ")}
Step 1 choice: ${allChoices[0] || "None"}, Step 2 choice: ${allChoices[1] || "None"}

3-MONTH FOLLOW-UP LABS:
- HbA1c: ${patient.followUpLabs?.hba1c || "N/A"}% (was ${patient.initialLabs.hba1c}%)
- eGFR: ${patient.followUpLabs?.egfr || "N/A"} (was ${patient.initialLabs.egfr})
- Creatinine: ${patient.followUpLabs?.creatinine || "N/A"} (was ${patient.initialLabs.creatinine})
- Weight: ${patient.followUpLabs?.weight || "N/A"}
- Patient reports: ${patient.followUpLabs?.sideEffectReport || "No issues"}

Task: Based on follow-up labs and patient report, what adjustments do you make? Which monitoring tests should be ordered? How do you manage any side effects or adherence issues?`,
  };

  const prompt = `${stepContexts[step]}

STUDENT'S DRUG CHOICE: ${selectedDrug}
STUDENT'S RATIONALE (typed): "${rationale || "No rationale provided"}"
STUDENT'S CONFIDENCE: ${confidence}%

Evaluate using the Pendleton Model. Assess BOTH the drug choice AND the rationale quality.
Return ONLY valid JSON (no markdown) in this structure:
{
  "isCorrect": boolean,
  "correctnessLevel": "optimal" | "acceptable" | "suboptimal" | "contraindicated",
  "pendletonFeedback": {
    "whatWentWell": ["2-3 things the student got RIGHT � drug choice, reasoning elements, considerations, rationale quality"],
    "whatCanImprove": ["2-3 constructive suggestions � missed contraindications, better alternatives, monitoring gaps, rationale gaps"]
  },
  "detailedRationale": "string (150-200 words: why choice is optimal/suboptimal/contraindicated, relevant mechanism, evidence citations, correct dose/monitoring if applicable)",
  "calibrationNote": "string (brief comment on confidence vs accuracy, 1-2 sentences)",
  "evidenceClip": {
    "title": "string (trial name or guideline, e.g., 'ADA 2022 Algorithm' or 'CREDENCE Trial')",
    "content": "string (1-3 sentence evidence snippet)",
    "urgency": "info" | "warning" | "critical"
  },
  "clinicalPearl": "string (1-2 sentence key takeaway for future cases)",
  "actionPoints": ["1-3 specific actions: next monitoring, dose adjustment, add-on therapy, patient counseling"]
}`;

  const result = await withRetry(() => model.generateContent(prompt));
  const text = result.response.text().trim();
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(clean);
}

export async function generateFinalSummary(
  apiKey = import.meta.env.VITE_GEMINI_KEY,
  { patient, choices, evaluations },
) {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const prompt = `Generate a final DiaScript Illness Script Summary for this completed case.

Patient: ${patient.demographics.age}yo ${patient.demographics.sex}, ${patient.demographics.ethnicity}
HbA1c at presentation: ${patient.initialLabs.hba1c}%, HbA1c at follow-up: ${patient.followUpLabs?.hba1c || "N/A"}%
eGFR: ${patient.initialLabs.egfr} ? ${patient.followUpLabs?.egfr || "N/A"}
Comorbidities: ${patient.comorbidities?.join(", ")}
Social context: ${patient.socialHistory?.sdohNote || "None"}

Student's journey:
- Step 1 (Initial Rx): ${choices[0]?.drugName || choices[0]} � Confidence ${choices[0]?.confidence}%
   Rationale given: "${choices[0]?.rationale || "None"}"
- Step 2 (Comorbidities): ${choices[1]?.drugName || choices[1]} � Confidence ${choices[1]?.confidence}%
   Rationale given: "${choices[1]?.rationale || "None"}"
- Step 3 (3-month follow-up): ${choices[2]?.drugName || choices[2]} � Confidence ${choices[2]?.confidence}%
   Rationale given: "${choices[2]?.rationale || "None"}"

Return ONLY valid JSON (no markdown):
{
  "illnessScript": {
    "patientPrototype": "string (2-3 sentence illness script for this patient archetype)",
    "keyComorbidityPivot": "string (why comorbidities changed the optimal drug, with mechanism)",
    "longTermManagementSummary": "string (what the ideal 3-month follow-up response was: dose/drug adjustments, monitoring ordered, side effects addressed)",
    "finalRecommendation": "string (evidence-based final drug plan with rationale and monitoring)"
  },
  "performanceScore": number (0-100, based on correctness and reasoning quality across all 3 steps),
  "masteryLevel": "Novice" | "Developing" | "Proficient" | "Expert",
  "strengthAreas": ["1-3 clinical reasoning strengths demonstrated"],
  "growthAreas": ["1-3 areas for improvement"],
  "scriptTheoryInsight": "string (1-2 sentences connecting this case to clinical reasoning / Script Theory)"
}`;

  const result = await withRetry(() => model.generateContent(prompt));
  const text = result.response.text().trim();
  const clean = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(clean);
}
