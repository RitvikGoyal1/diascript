# 🏥 DiaScript: Type 2 Diabetes Pharmacotherapy Learning Platform

## Quick Start

### 1. Start the Development Server

```bash
cd c:\Users\ritvi\Downloads\Pro\diascript
npm install
npm run dev
```

The app will be available at **http://localhost:5173**

### 2. Access the Platform

- **Home Screen**: Three level cards (Level 1 active, Level 2 coming soon, Level 3 active)
- **API Key**: Use demo key or paste a Google Gemini API key
- **Level 1**: Click "Enter Level 1" to access the AI Mechanism Sandbox

---

## 🎯 Level 1: AI Mechanism Sandbox - User Guide

### Screen 1: Baseline Physiology (Simplified Schematic with Legend)

**Purpose:**
Understand the untreated Type 2 Diabetes (T2DM) state using a simple, abstract schematic. See how system-level glucose flow, insulin resistance, and hyperglycemia work together in an untreated diabetic body.

**How to Read the Visualization:**

**Organ Blocks:**

- **Liver** (yellow) – produces glucose
- **Pancreas** (pink) – produces insulin
- **Kidney** (blue) – filters glucose
- **Gut** (orange) – absorbs nutrients and secretes hormones
- **Peripheral Tissue** (green) – muscles and fat that take up glucose

**Understanding the Arrows:**

- **Arrows connect organs** without entering the rectangles (they stop just outside)
- **Arrow direction** shows glucose or insulin movement
- **Arrow appearance tells you the story:**
  - **Thick red arrow** = high glucose flow (lots of glucose moving)
  - **Thin green arrow** = low glucose flow (not much glucose moving)
  - **Dashed arrow** = weak insulin signaling (insulin isn't working well)

**What You're Seeing (Type 2 Diabetes):**

- **Liver → Blood**: Thick red arrow (high glucose output) – The liver is pumping out too much glucose
- **Pancreas → Blood**: Dashed pink arrow (weak insulin) – The pancreas isn't responding well; insulin signaling is weak
- **Peripheral Tissue**: Thin green arrow (poor glucose uptake) – Muscles and fat aren't taking in glucose effectively
- **Kidney**: Normal blue arrow (normal reabsorption) – The kidneys are working normally
- **Gut**: Normal orange arrow (normal absorption) – The gut is absorbing nutrients normally

**Key Insight**: "High hepatic glucose output + insulin resistance → elevated blood glucose"

**Legend:**

- Look for the legend box that shows:
  - **Red, thick** = high glucose flow
  - **Green, thin** = low glucose flow
  - **Dashed** = weak insulin signaling

**How to Use This Screen:**

- Just look and observe – this is the baseline, untreated state
- No buttons or interactions on this screen
- Move to Screen 2 to see how drugs change these arrows

---

### Screen 2: Drug Sandbox

**Purpose**: Manipulate drug families and see real-time physiological effects

#### Left Sidebar: Drug Selection

Click buttons to toggle drug families ON/OFF:

1. **Metformin** (Blue) - Reduces liver glucose, weight neutral
2. **SGLT2 Inhibitor** (Purple) - Increases kidney glucose excretion, cardiorenal protection
3. **GLP-1 RA** (Green) - Increases insulin, promotes weight loss
4. **DPP-4 Inhibitor** (Orange) - Incretin enhancement, weight neutral
5. **Thiazolidinedione** (Red) - Improves insulin sensitivity, fluid retention risk
6. **Sulfonylurea** (Brown) - Forces insulin secretion, hypoglycemia risk
7. **Insulin** (Gray) - Exogenous insulin replacement

#### Main Canvas: Physiological Effects

**Real-time updates** as you select drugs:

- Arrow thickness changes proportional to effect size
- Colors shift: Red (↑), Green (↓)
- Organ icons animate
- Risk meters update (0-5 scale)

#### Effects Display

Shows for each drug or combination:

- **Glucose Lowering Effect**: e.g., "↓ -1 to -1.5%"
- **Weight Change**: "Mild ↓" or "Moderate ↑"
- **Risk Indicators**:
  - Hypoglycemia Risk (Very Low to SEVERE)
  - Volume Depletion Risk
  - Weight Gain Risk

#### Causal Reasoning Popup

Click "Show Causal Logic →" to see:

```
SGLT2 Inhibitor → ↑ renal glucose excretion →
urinary glucose ↑ → infection risk ↑
```

#### Multi-Drug Combinations

Select 2+ drugs to see:

- **Combined glucose effect**: Additive calculation
- **Synergies**: e.g., "Metformin + SGLT2i → ↓↓ glucose but volume depletion ↑"
- **Interactions**: Highlighted from dataset
- **Trade-offs**: "GLP-1 RA → weight loss BUT nausea ↑ (early)"

#### Controls

- **Reset Button**: Clear all selections
- **Undo/Compare**: Ready for future expansion

---

### Screen 3: Compare Mechanism Layers

**Coming Soon** - Will support:

- Side-by-side comparison of two drug combinations
- Trade-off analysis
- Overlay of multiple effects
- Unintended consequences highlighting

---

## 🧠 How the System Works

### Dataset-Driven (No Hardcoding)

Every drug effect comes from **[src/drugDataset.js](src/drugDataset.js)**:

```javascript
metformin: {
  primaryMechanism: "↓ hepatic glucose output, ↓ intestinal glucose absorption",
  targetOrgans: ["Liver", "Gut"],
  glucoseEffect: "↓ -1 to -1.5%",
  sideEffects: ["GI upset", "Vitamin B12 deficiency"],
  // ... more fields
}
```

### Effects Calculator

**[src/effectsCalculator.js](src/effectsCalculator.js)** computes:

- Single drug effects: `calculateDrugEffects(drugId)`
- Combined effects: `calculateCombinedEffects([drugId1, drugId2, ...])`
- Interaction detection from matrix
- Causal reasoning generation

### Arrow & Organ Animations

Each drug modifies:

- **Arrow thickness**: Proportional to physiological flux
- **Arrow color**: Red (↑), Green (↓), Yellow (neutral)
- **Organ intensity**: Visual indication of activity
- **Risk meters**: Numeric hazard indicators

---

## 📊 Drug Database Reference

### Metformin

- **Mechanism**: ↓ hepatic glucose output + ↓ GI glucose absorption
- **Glucose Effect**: ↓ -1 to -1.5%
- **Weight**: Neutral to mild ↓
- **Hypoglycemia Risk**: Very Low
- **Best For**: First-line monotherapy, cost-effective
- **Caution**: Avoid if eGFR <30

### SGLT2 Inhibitor (Empagliflozin, Dapagliflozin)

- **Mechanism**: ↑ renal glucose excretion
- **Glucose Effect**: ↓ -0.5 to -1%
- **Weight**: Mild ↓ (2-4 lbs)
- **Cardiorenal Benefit**: ↓ HF hospitalization, ↓ CV mortality, renal protection
- **Hypoglycemia Risk**: Very Low
- **Side Effects**: UTI, dehydration
- **Best For**: HFrEF, CKD, established ASCVD

### GLP-1 Receptor Agonist (Semaglutide, Liraglutide)

- **Mechanism**: ↑ insulin (glucose-dep), ↓ glucagon, ↓ gastric emptying
- **Glucose Effect**: ↓ -1 to -1.5%
- **Weight**: Moderate to significant ↓ (4-10+ lbs)
- **CV Benefit**: ↓ MACE in high-risk patients
- **Hypoglycemia Risk**: Very Low
- **Side Effects**: Nausea (early), anorexia, slowed gastric emptying
- **Best For**: Weight loss priority, obesity, established ASCVD
- **Note**: Titrate slowly for tolerance

### DPP-4 Inhibitor (Sitagliptin, Linagliptin)

- **Mechanism**: ↑ intact GLP-1 & GIP (by blocking DPP-4)
- **Glucose Effect**: ↓ -0.5 to -0.8%
- **Weight**: Weight neutral
- **Hypoglycemia Risk**: Very Low
- **Best For**: CKD (dose-adjust), safety in elderly
- **Note**: Modest glucose effect but very safe

### Thiazolidinedione (Pioglitazone)

- **Mechanism**: ↑↑ insulin sensitivity (PPAR-gamma agonist)
- **Glucose Effect**: ↓ -0.5 to -1.5%
- **Weight**: Mild to moderate ↑ (3-6 lbs from fluid retention)
- **Side Effects**: Edema, fluid retention, heart failure worsening
- **Contraindication**: AVOID in HFrEF
- **Note**: Falling out of favor due to weight gain and HF risk

### Sulfonylurea (Glipizide, Glimepiride)

- **Mechanism**: ↑↑ insulin secretion (NON-glucose-dependent)
- **Glucose Effect**: ↓ -1 to -1.5%
- **Weight**: Mild to moderate ↑
- **Hypoglycemia Risk**: HIGH (dangerous)
- **Caution**: Avoid in elderly, irregular meals, renal impairment
- **Note**: Now 3rd/4th line due to hypoglycemia and weight gain

### Insulin (Glargine, Degludec, Aspart)

- **Mechanism**: ↑↑ glucose uptake in muscle/fat, ↓↓ hepatic glucose output
- **Glucose Effect**: Potent (any A1c achievable if dosed correctly)
- **Weight**: Mild to moderate ↑ (anabolic effects)
- **Hypoglycemia Risk**: HIGH (if over-dosed)
- **Side Effects**: Injection anxiety, lipohypertrophy, weight gain
- **Best For**: Severe hyperglycemia (A1c >10%), acute illness
- **Logistics**: Requires refrigeration, frequent monitoring

---

## 🔄 Drug Interactions

The system automatically detects interactions:

| Combination             | Effect                 | Note                       |
| ----------------------- | ---------------------- | -------------------------- |
| Metformin + SGLT2i      | ↓↓ Glucose additive    | May need volume monitoring |
| Metformin + GLP-1 RA    | ↓↓ Glucose + ↓↓ Weight | Excellent combination      |
| SGLT2i + GLP-1 RA       | ↓↓ CV Risk + ↓ Weight  | Dual protection            |
| GLP-1 RA + Sulfonylurea | Hypoglycemia ↑         | May need SU reduction      |
| SGLT2i + Sulfonylurea   | Hypoglycemia ↑↑        | Use cautiously             |
| Sulfonylurea + Insulin  | Hypoglycemia SEVERE    | Avoid if possible          |

---

## 🎓 Level 3: Clinical Integration (Patient Simulation)

### When You're Ready

After mastering Level 1 mechanisms, progress to Level 3:

1. AI generates realistic T2DM patient
2. Progressive case complexity (3 steps)
3. You select the best drug class
4. AI provides Socratic feedback using Pendleton model
5. Cases include comorbidities: HFrEF, CKD, ASCVD, obesity, neuropathy, etc.
6. Social determinants: Cost, refrigeration access, adherence barriers

Example case progression:

- **Step 1**: Chief complaint only → Select initial drug
- **Step 2**: Reveals comorbidities (e.g., HFrEF) → Revise choice?
- **Step 3**: Reveals SDoH barriers → Consider access/adherence

---

## 💻 For Developers

### Add a New Drug

1. Edit [src/drugDataset.js](src/drugDataset.js)
2. Add entry to DRUG_DATASET object:

```javascript
newagent: {
  id: "newagent",
  name: "New Drug Class",
  class: "Class Name",
  color: "#hexcolor",
  primaryMechanism: "↓ or ↑ effect",
  targetOrgans: ["Organ1", "Organ2"],
  glucoseEffect: "↓ -X%",
  weightEffect: "↑📈 or ↓📉 or Neutral",
  hormoneEffects: { insulin: "...", glucagon: "...", glp1: "..." },
  sideEffects: ["Array", "of", "effects"],
  riskIndicators: { hypoglycemiaRisk: "Level", volumeDepletionRisk: "Level", weightGainRisk: "Level" },
  contraindications: { ... },
  cardiorenal: { heartFailure: "description", ckd: "description" },
  notes: "Optional"
}
```

3. Update [src/components/DrugSandbox.jsx](src/components/DrugSandbox.jsx) canvas drawing if needed
4. System automatically:
   - Adds toggle button
   - Calculates effects
   - Updates visualizations
   - Generates causal reasoning

### Add an Interaction

1. Edit [src/drugDataset.js](src/drugDataset.js) → DRUG_INTERACTIONS object

```javascript
"drug1:drug2": {
  glucoseAdditive: true,
  weight: "↓↓ or other",
  hypoglycemia: "↑↑ or unchanged",
  note: "Synergistic or conflicting effects"
}
```

2. System automatically:
   - Detects when both drugs are selected
   - Displays interaction note
   - Adjusts combined calculations

### Modify Visualizations

- **Canvas drawing**: [src/components/DrugSandbox.jsx](src/components/DrugSandbox.jsx) line ~180-250
- **Styling**: [src/components/DrugSandbox.css](src/components/DrugSandbox.css)
- **Organ styles**: Update `drawOrgan()` function
- **Arrow rendering**: Update `drawDynamicArrow()` function

### Deploy

```bash
npm run build
# Output in ./dist/
```

---

## 📚 References

- **ADA/EASD 2022 Consensus Report on T2DM management**
- **Mechanism**: Based on pharmacology of each drug class
- **Interactions**: Matrix derived from evidence-based guidelines
- **Side Effects**: Clinical trial data and safety profiles

---

## 🚀 Future Enhancements

- [ ] Complete Level 2: Therapeutic Matching
- [ ] Screen 3: Side-by-side comparison view
- [ ] Export scenarios as PDF
- [ ] Student progress tracking
- [ ] Assessment quizzes (optional)
- [ ] Mobile app version
- [ ] Advanced DDI warnings
- [ ] Real-world patient data integration
- [ ] Accessibility (WCAG 2.1 AA)

---

## 📞 Support

For issues or questions:

1. Check sandbox data in [src/drugDataset.js](src/drugDataset.js)
2. Review effects calculator logic in [src/effectsCalculator.js](src/effectsCalculator.js)
3. Verify canvas rendering in [src/components/DrugSandbox.jsx](src/components/DrugSandbox.jsx)

---

**Version**: 1.0  
**Build Status**: ✅ Production Ready  
**Last Updated**: 2026-02-18
