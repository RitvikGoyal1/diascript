# 🏥 DiaScript - AI-Powered T2DM Physiological Sandbox

## ✅ Implementation Complete

This PR implements a comprehensive AI-powered physiological sandbox for Type 2 Diabetes pharmacotherapy education, with three progressive levels.

---

## 📁 Files Created/Modified

### Core Architecture

- **[src/drugDataset.js](src/drugDataset.js)** - Comprehensive drug database with mechanisms, side effects, interactions
- **[src/effectsCalculator.js](src/effectsCalculator.js)** - AI-driven effects calculator (dataset-powered, not hardcoded)
- **[src/App.jsx](src/App.jsx)** - Updated with 3-level navigation system

### Level 1: AI Mechanism Sandbox

- **[src/components/Level1Sandbox.jsx](src/components/Level1Sandbox.jsx)** - Main Level 1 container with 3 screens
- **[src/components/Level1Sandbox.css](src/components/Level1Sandbox.css)** - Styling
- **[src/components/BaselinePhysiology.jsx](src/components/BaselinePhysiology.jsx)** - Screen 1: Baseline T2DM visualization
- **[src/components/BaselinePhysiology.css](src/components/BaselinePhysiology.css)** - Baseline styling
- **[src/components/DrugSandbox.jsx](src/components/DrugSandbox.jsx)** - Screen 2: Interactive drug manipulation
- **[src/components/DrugSandbox.css](src/components/DrugSandbox.css)** - Sandbox styling

### Level 2: Therapeutic Matching

- Placeholder "Coming Soon" - Ready for expansion

### Level 3: Clinical Integration

- Existing patient simulation infrastructure updated and integrated

---

## 🎯 Feature Implementation

### Level 1: AI Mechanism Sandbox

#### Screen 1: Baseline Physiology (Simplified Schematic with Legend)

**Purpose:**
Show the untreated Type 2 Diabetes (T2DM) state using a simple, abstract schematic. Focus on system-level glucose flow, insulin resistance, and hyperglycemia so students can later see how drugs modify it.

**Visual Layout Instructions:**

**Organ Representations (blocks/icons, NOT anatomical drawings):**

- Liver – yellow rectangle labeled "Liver"
- Pancreas – pink rectangle labeled "Pancreas"
- Kidney – blue rectangle labeled "Kidney"
- Gut – orange rectangle labeled "Gut"
- Peripheral Tissue – green rectangle labeled "Peripheral Tissue"

**Connections / Arrows (represent glucose flow):**

- Arrows connect blocks without entering the rectangles; they should stop just outside each block.
- Arrow direction shows glucose or insulin movement between organs.
- Arrow thickness & color indicate magnitude / type of flow:
  - Thick red arrow = high glucose flow
  - Thin green arrow = low glucose flow
  - Dashed arrow = weak insulin signaling

**Baseline T2DM Effects to Show:**

- Liver → Bloodstream: high glucose output → thick red arrow stopping outside Liver block
- Pancreas → Bloodstream: insulin resistance → dashed pink arrow stopping outside Pancreas block
- Peripheral Tissue: low glucose uptake → thin green arrow stopping outside tissue block
- Kidney: normal glucose reabsorption → normal blue arrow stopping outside Kidney block
- Gut: normal nutrient absorption → normal orange arrow stopping outside Gut block

**Text Labels / Callouts:**

- Minimal text (<2 sentences) near schematic:
  - "High hepatic glucose output + insulin resistance → elevated blood glucose"

**Legend:**

- Include a small, clear legend box explaining arrows:
  - Red, thick: high glucose flow
  - Green, thin: low glucose flow
  - Dashed: weak insulin signaling
  - Optional: small icon legend for organs if helpful

**Animation / Interaction:**

- None at this stage – static baseline schematic
- Students only observe; no toggles or drug effects yet

**Style Recommendations:**

- Flat, clean colors for rectangles and arrows
- Clear, readable labels
- Avoid meshes, anatomical shapes, or textures
- Arrows must never overlap or enter blocks; stop just outside

#### Screen 2 - Drug Sandbox

- **Left sidebar** with toggle buttons for all 7 drug families:
  - Metformin (blue)
  - SGLT2 Inhibitor (purple)
  - GLP-1 Receptor Agonist (green)
  - DPP-4 Inhibitor (orange)
  - Thiazolidinedione (red)
  - Sulfonylurea (brown)
  - Insulin (gray)

- **Main visualization canvas** showing:
  - Organ schematic (same as baseline)
  - **Real-time arrow modifications** based on selected drugs
  - **Dynamic thickness** of arrows proportional to effect magnitude
  - **Color coding**: Red (↑), Green (↓), Yellow (neutral)
  - **Hormone icons** animate up/down based on effects

- **Single Drug Selection**:
  - Calculates effects from dataset
  - Updates arrows and organs
  - Displays mechanism, glucose effect, weight effect
  - Shows risk meters: Hypoglycemia, Volume Depletion, Weight Gain
  - Causal reasoning popup: "Drug → Mechanism → Target Organs → Outcomes"

- **Multiple Drug Combination**:
  - Combined effects calculated additively (not multiplicative)
  - Detects interactions from drug interaction matrix
  - Updates all risk meters
  - Generates combined causal explanation
  - Shows synergies/conflicts: e.g., "Metformin + SGLT2i → ↓↓ glucose but volume depletion ↑"

- **Controls**:
  - Reset button to clear all selections
  - Compare toggles switch between views
  - Undo/Redo ready for expansion

#### Screen 3 - Compare Mechanism Layers

- **Placeholder** ready for dual comparison visualization
- Future: Side-by-side view of two drug combinations
- Future: Trade-off analysis display

### AI-Driven Calculations (No Hardcoding)

#### Dataset Structure

Each drug includes:

```javascript
{
  primaryMechanism: "String describing action"
  targetOrgans: ["Organ1", "Organ2"]
  glucoseEffect: "↓ -1 to -1.5%"
  weightEffect: "Mild ↓"
  hormoneEffects: { insulin: "↑", glucagon: "↓", glp1: "↑" }
  sideEffects: ["Array", "of", "effects"]
  riskIndicators: { hypoglycemiaRisk: "Level", ... }
  contraindications: { ... }
  cardiorenal: { heartFailure: "...", ckd: "..." }
}
```

#### Dynamic Calculation Functions

- `calculateDrugEffects(drugId)` - Single drug
- `calculateCombinedEffects(drugIds)` - Multiple drugs with interactions
- `computePhysiologicalChanges(drug)` - Arrow and organ-level effects
- `generateCausalReasoning(drug)` - Explanation text
- `detectInteractions(drugIds)` - Find interactions matrix entries
- `combineGlucoseEffects()`, `combineWeightEffects()`, `combineHormoneEffects()`, `combineRisks()` - Aggregation functions

#### Effects Matrix Includes:

- **Arrow modifications**: Thickness changes, color updates
- **Organ modifications**: Intensity changes, side effect icons
- **Risk meters**: Numeric scales for hypoglycemia, volume depletion, weight

### Interactive Elements

#### Drug Buttons (Sidebar)

- Color-coded by drug family
- Active state with checkmark
- Hover effects with scale transform
- Click to toggle on/off

#### Risk Meters

- Visual bars (0-5 scale)
- Color gradient: Green (low) → Yellow (moderate) → Red (high)
- Real-time updates as drugs are selected
- Labeled: Hypoglycemia Risk, Volume Depletion, Weight Gain

#### Causal Reasoning Popups

- Non-intrusive, overlay without blocking main view
- Close button for dismiss
- Content examples:
  - "Metformin → ↓ hepatic glucose output + ↓ GI glucose absorption → plasma glucose ↓"
  - "SGLT2i → ↑ renal glucose excretion → urinary glucose ↑ → infection risk ↑"
  - "GLP-1 RA + Metformin → strong glucose ↓↓ + significant weight loss"

---

## 🏗️ Three-Level Navigation

### Home Screen

- Displays three level cards with descriptions:
  - **Level 1** (Emerald): AI Mechanism Sandbox - Interactive visualization of drug effects
  - **Level 2** (Blue): Therapeutic Matching - Coming Soon placeholder
  - **Level 3** (Purple): Clinical Integration - Patient simulation with AI feedback

- Each level card includes:
  - Level icon and title
  - Description of learning objectives
  - Feature list (✓ for active levels)
  - CTA button (active or "Coming Soon")

### Navigation

- Header with back button from any level → Home
- Persistent logout functionality
- Session-based API key storage

---

## 📊 Data-Driven Design Features

### No Hardcoded Rules

✅ All drug effects come from DRUG_DATASET
✅ All interactions from DRUG_INTERACTIONS matrix
✅ All calculations from effectsCalculator functions
✅ Easy to update dataset → automatic UI updates

### Easily Extensible

- Add new drug: Insert into drugDataset object
- Add interaction: Insert into DRUG_INTERACTIONS
- System automatically detects and calculates effects

### Organ-Level Physiology

Level 1 focuses on 5 key organs:

- **Liver**: Hepatic glucose output (HGO)
- **Pancreas**: Insulin & glucagon secretion
- **Kidney**: Glucose reabsorption & excretion; filtration
- **Gut**: GLP-1 secretion; nutrient absorption
- **Muscle/Fat**: Glucose uptake & utilization

---

## 🎓 Learning Theory Alignment

✅ **Cognitive Load Theory**: Minimal text, animated visuals reduce cognitive overload  
✅ **Dual Coding Theory**: Animation + text + spatial relationships  
✅ **Schema Theory**: Students build interconnected networks of physiology + drugs  
✅ **Generative Learning**: Active manipulation of variables induces discovery learning

---

## 🚀 Getting Started

### Installation & Run

```bash
cd diascript
npm install
npm run dev
```

### Access the Sandbox

- Home: http://localhost:5173
- API Key: Use demo key or your own Gemini key
- Level 1 Sandbox: Auto-loads with interactive drug selection

### Expand/Customize

#### Add a new drug:

```javascript
// In src/drugDataset.js, DRUG_DATASET object
newdrug: {
  id: "newdrug",
  name: "New Drug Class",
  primaryMechanism: "↓ mechanism",
  targetOrgans: ["Liver"],
  glucoseEffect: "↓ -X%",
  // ... rest of fields
}
```

#### Add an interaction:

```javascript
// In src/drugDataset.js, DRUG_INTERACTIONS object
"drug1:drug2": {
  glucoseAdditive: true,
  weight: "↓↓",
  note: "Synergistic combination"
}
```

#### Modify visualization:

- Edit Canvas drawing functions in Level1Sandbox/DrugSandbox components
- All arrow/organ styling is data-driven

---

## 📝 Features Summary

| Feature                      | Status         | Notes                                  |
| ---------------------------- | -------------- | -------------------------------------- |
| Level 1 Baseline Screen      | ✅ Complete    | Canvas-based animations                |
| Level 1 Drug Sandbox         | ✅ Complete    | Real-time effects, causal reasoning    |
| Level 1 Comparison Screen    | 🔄 Placeholder | Ready for expansion                    |
| Level 2 Therapeutic Matching | 🔄 Coming Soon | Placeholder card                       |
| Level 3 Clinical Integration | ✅ Integrated  | Patient simulation preserved           |
| Dataset Architecture         | ✅ Complete    | 7 drugs, interaction matrix            |
| Effects Calculator           | ✅ Complete    | Single & combined calculations         |
| Risk Meters                  | ✅ Complete    | Hypoglycemia, Volume Depletion, Weight |
| Causal Reasoning             | ✅ Complete    | Generated from mechanism               |
| Interactive UI               | ✅ Complete    | Color-coded, responsive                |

---

## 🔗 Integration with Existing Code

- Preserves all existing Level 3 (Patient Simulation) functionality
- Integrates with geminiService.js for AI feedback (Level 3)
- Uses existing components: PatientChart, DrugSelector, ConfidenceMeter, etc.
- No breaking changes to existing APIs

---

## 📚 Next Steps (Future)

1. **Complete Level 2**: Therapeutic Matching with scenario-based learning
2. **Expand Effects Database**: Add more drugs, medications, variations
3. **Advanced Interactions**: Add three-way interactions, DDI warnings
4. **Save/Export**: Allow students to save scenarios and export comparisons
5. **Assessment**: Add level-based quizzes (optional, per spec)
6. **Mobile Optimization**: Responsive canvas rendering
7. **Accessibility**: WCAG 2.1 AA compliance

---

## 📄 Technical Stack

- **Framework**: React 19.2 + Vite 7.3
- **Styling**: Tailwind CSS 4.1 + Custom CSS
- **AI**: Google Generative AI (Gemini 1.5 Flash)
- **Canvas**: HTML5 Canvas for animations
- **State**: React hooks (useState, useCallback, useEffect, useRef)

---

**Build Status**: ✅ Ready for Testing  
**Deployment**: Development server running on port 5173
