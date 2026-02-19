# 🛠️ DiaScript - Technical Architecture

## Project Structure

```
diascript/
├── src/
│   ├── App.jsx                          # Main app with 3-level navigation
│   ├── drugDataset.js                   # Complete drug database (no hardcoding)
│   ├── effectsCalculator.js             # AI effects calculation engine
│   ├── geminiService.js                 # Google Gemini AI integration (Level 3)
│   ├── constants.js                     # Shared constants
│   ├── index.css                        # Global styles
│   ├── main.jsx                         # Entry point
│   ├── components/
│   │   ├── Level1Sandbox.jsx            # Level 1 main container
│   │   ├── Level1Sandbox.css
│   │   ├── BaselinePhysiology.jsx       # Screen 1: Baseline visualization
│   │   ├── BaselinePhysiology.css
│   │   ├── DrugSandbox.jsx              # Screen 2: Interactive drug manipulation
│   │   ├── DrugSandbox.css
│   │   ├── ApiKeySetup.jsx              # API key configuration
│   │   ├── PatientChart.jsx             # Patient info display (Level 3)
│   │   ├── DrugSelector.jsx             # Drug selection buttons (Level 3)
│   │   ├── ConfidenceMeter.jsx          # Confidence slider (Level 3)
│   │   ├── ReasoningLog.jsx             # Decision history (Level 3)
│   │   ├── EvidenceClips.jsx            # Evidence cards (Level 3)
│   │   ├── FinalSummary.jsx             # Summary modal (Level 3)
│   │   └── StepIndicator.jsx            # Step progress (Level 3)
│   └── assets/                          # Images, icons
├── public/                              # Static files
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── index.html
```

---

## Core Data Structures

### DRUG_DATASET Object

**File**: [src/drugDataset.js](src/drugDataset.js)

```javascript
{
  [drugId]: {
    id: string,
    name: string,
    class: string,
    color: '#hexcolor',
    primaryMechanism: string,
    targetOrgans: string[],
    glucoseEffect: string,          // "↓ -X%"
    weightEffect: string,           // "↑", "↓", "Neutral"
    hormoneEffects: {
      insulin: string,              // "↑", "↓", "Neutral"
      glucagon: string,
      glp1: string
    },
    sideEffects: string[],
    riskIndicators: {
      hypoglycemiaRisk: string,     // "Very Low" to "SEVERE"
      volumeDepletionRisk: string,
      weightGainRisk: string
    },
    contraindications: {},          // Object with specific warnings
    cardiorenal: {                  // Optional: CV/renal specific benefits
      heartFailure: string,
      ckd: string
    },
    notes: string
  }
}
```

### DRUG_INTERACTIONS Matrix

**File**: [src/drugDataset.js](src/drugDataset.js)

```javascript
{
  "drug1:drug2": {
    glucoseAdditive: boolean,
    weight: string,               // "↓↓", "Neutral", "↑"
    hypoglycemia: string,        // Optional
    cardiovascular: string,      // Optional
    note: string                 // Description
  }
}
```

### BASELINE_ARROWS Array

Defines baseline glucose and hormone flow:

```javascript
[
  {
    id: string,
    from: string, // Organ or "blood"
    to: string, // Organ or "blood"
    label: string,
    baseThickness: number, // Pixels
    color: string, // "red", "blue", etc.
    hormoneFlow: boolean,
  },
];
```

---

## Effects Calculator Functions

**File**: [src/effectsCalculator.js](src/effectsCalculator.js)

### `calculateDrugEffects(drugId: string): EffectResult`

Computes single drug effects.

**Returns**:

```javascript
{
  drugId: string,
  drugName: string,
  mechanism: string,
  targetOrgans: string[],
  glucose: string,
  weight: string,
  hormones: { insulin, glucagon, glp1 },
  sideEffects: string[],
  risks: { hypoglycemiaRisk, volumeDepletionRisk, weightGainRisk },
  physiology: ComputedPhysiology,
  reasoning: string
}
```

### `calculateCombinedEffects(drugIds: string[]): CombinedResult`

Computes effects for multiple drugs with interactions.

**Returns**:

```javascript
{
  drugs: EffectResult[],         // Individual effects
  combined: {
    mechanisms: string,
    organTargets: string[],
    glucoseEffect: string,       // Additive calculation
    weightEffect: string,        // Additive
    hormoneCombined: {},         // Aggregated
    allSideEffects: string[],
    riskSummary: {
      hypoglycemiaLevel: 0-5,
      volumeDepletionLevel: 0-5,
      weightGainLevel: 0-5
    },
    physiology: ComputedPhysiology,
    interactions: Interaction[],
    reasoning: string
  }
}
```

### `computePhysiologicalChanges(drug): PhysiologyMods`

Maps drug mechanisms to visual changes.

**Returns**:

```javascript
{
  arrowMods: {
    [arrowId]: {
      thicknessChange: number,   // -N to +N pixels
      note: string
    }
  },
  organMods: {
    [organName]: {
      intensity: string,
      color: string,
      sideEffect: string
    }
  },
  riskMeters: {
    hypoglycemia: number,        // -5 to +5
    volumeDepletion: number,
    weight: number
  }
}
```

### `generateCausalReasoning(drug): string`

Creates human-readable causal explanation.

**Example output**:

```
"SGLT2 inhibitor → glucose excretion ↑ → urinary glucose ↑
→ infection risk ↑"
```

### `generateCombinedReasoning(effectsList): string`

Creates explanation for multiple drugs with synergies/conflicts.

**Example output**:

```
"Metformin + SGLT2i → synergistic glucose ↓↓
(↓ HGO + ↑ glycosuria), additive weight loss,
but volume depletion risk ↑"
```

### `detectInteractions(drugIds): Interaction[]`

Checks drug interaction matrix.

**Returns**:

```javascript
[
  {
    drugs: [drugId1, drugId2],
    detail: { glucoseAdditive, weight, note },
  },
];
```

---

## Component API

### Level1Sandbox

**Props**: None (manages own state)

**State**:

- `screen`: "baseline" | "sandbox" | "compare"

**Features**:

- 3-screen navigation tabs
- Auto-switches between Level 1 screens

### DrugSandbox

**Props**: None

**State**:

- `selectedDrugs`: string[] (drug IDs)
- `effects`: EffectResult | CombinedResult | null
- `showReasoning`: string | null (popup content)

**Functions**:

- `toggleDrug(drugId)`: Add/remove drug
- `resetSelection()`: Clear all
- Canvas rendering with real-time updates

### BaselinePhysiology

**Props**: None

**Features**:

- Canvas-based animation (requestAnimationFrame)
- Color-coded arrows
- Pulsing glucose indicator
- Legend for visual encoding

---

## Canvas Drawing Functions

**File**: [src/components/DrugSandbox.jsx](src/components/DrugSandbox.jsx)

### `drawOrgan(ctx, x, y, radius, color, label)`

Draws a circular organ.

### `drawDynamicArrow(ctx, fromX, fromY, toX, toY, thickness, color, label)`

Draws arrow with dynamic thickness and arrowhead.

### `drawRiskMeters(ctx, width, height, riskMeters)`

Renders 3 risk meters (hypoglycemia, volume depletion, weight).

### `drawMeter(ctx, x, y, width, height, value, label)`

Individual meter bar (0-5 scale, color gradient).

---

## State Management

### App Component Global State

```javascript
state: {
  patient: PatientData | null,
  currentStep: 1-3,
  completedSteps: number[],
  selectedDrug: string | null,
  confidence: 0-100,
  reasoningLog: LogEntry[],
  evidenceClips: Clip[],
  choices: Choice[],
  finalSummary: Summary | null,
  loading: boolean,
  error: string | null,
  phase: "idle" | "active" | "complete"
}

currentLevel: null | "level1" | "level3"
```

### Level1Sandbox Local State

```javascript
screen: "baseline" | "sandbox" | "compare";
```

### DrugSandbox Local State

```javascript
selectedDrugs: string[]
effects: EffectResult | CombinedResult | null
showReasoning: string | null
```

---

## Data Flow Diagram

```
User clicks drug button
    ↓
toggleDrug(drugId)
    ↓
setSelectedDrugs([...])
    ↓
useEffect triggers calculateDrugEffects() or calculateCombinedEffects()
    ↓
setEffects(result)
    ↓
useEffect re-renders canvas
    ↓
Canvas draws:
  - Organs (fixed positions)
  - Arrows (thickness/color from effects)
  - Risk meters
  - Labels
    ↓
User clicks "Show Causal Logic"
    ↓
setShowReasoning(effects.reasoning)
    ↓
Popup modal displays
```

---

## Styling Architecture

### Color Scheme

- **Emerald**: Level 1 accent (#059669)
- **Blue**: Primary (#0ea5e9, #3b82f6)
- **Purple**: Level 3 accent (#7c3aed)
- **Drug family colors**: Defined in DRUG_DATASET

### Responsive Design

- Desktop: Full layout with sidebars
- Tablet: Stacked sections
- Mobile: Single column (future)

### CSS-in-JS & Tailwind

- **Global**: [src/index.css](src/index.css) (Tailwind imports)
- **Component-specific**: \*.css files for complex styling
- **Inline**: Minimal, only for dynamic colors from dataset

---

## API Integration (Level 3)

### Gemini AI Functions

**File**: [src/geminiService.js](src/geminiService.js)

- `generatePatientCase(apiKey)`: Creates realistic T2DM patient
- `evaluateChoice(apiKey, {patient, step, selectedDrug, confidence})`: Provides feedback
- `generateFinalSummary(apiKey, {patient, choices, evaluations})`: End-of-case summary

### Environment

- **Model**: gemini-1.5-flash
- **System Prompt**: Socratic medical tutor
- **Session Storage**: API key persisted (sessionStorage)

---

## Build & Deployment

### Development

```bash
npm run dev          # Start Vite dev server (port 5173)
npm run lint         # Run ESLint
```

### Production

```bash
npm run build        # Create optimized ./dist/
npm run preview      # Preview production build locally
```

### Vite Configuration

- **Port**: 5173 (default)
- **Plugins**: @vitejs/plugin-react, @tailwindcss/vite
- **Build output**: ./dist/ (static files)

---

## Performance Considerations

### Canvas Rendering

- Requestanimationframe loop (60fps target)
- Cleanup on unmount (cancelAnimationFrame)
- Single canvas per component

### Effects Calculation

- O(n) for single drug
- O(n²) for interaction detection (matrix lookup)
- Memoization ready for optimization

### Bundle Size

- React: ~40KB
- Tailwind: ~30KB
- Vite runtime: ~5KB
- Total gzipped: ~75KB estimated

---

## Testing Recommendations

### Unit Tests (jest + @testing-library/react)

```javascript
// Test effect calculations
test('calculateDrugEffects returns correct structure', () => { ... });

// Test interaction detection
test('detectInteractions finds matching pairs', () => { ... });

// Test Canvas rendering doesn't throw
test('DrugSandbox renders without crashing', () => { ... });
```

### E2E Tests (Cypress or Playwright)

```javascript
// User flow: Select 2 drugs, verify combined effects
describe('Drug Sandbox Flow', () => {
  it('should calculate combined effects correctly', () => { ... });
});
```

---

## Debugging Tips

### Canvas Issues

- Check `drawOrgan()`, `drawDynamicArrow()` in DrugSandbox.jsx
- Verify canvas context (ctx.canvas.width/height)
- Use `console.log()` in animation loop (watch FPS)

### State Issues

- Use React DevTools for state inspection
- Check if `setSelectedDrugs()` is being called
- Verify effects calculation in browser console

### API Integration

- Check Gemini API key validity
- Test with demo key first
- Monitor API rate limits

---

## Security Considerations

- **API Key**: Never commit to git; use sessionStorage only
- **Input Validation**: Sanitize drug IDs before calculations
- **CORS**: Verify Gemini API CORS settings
- **Data Privacy**: Patient data not persisted to database

---

## Future Extensibility

### Adding a New Level

1. Create `LevelX.jsx` component in `/components`
2. Add level card to App.jsx home screen
3. Handle routing: `if (currentLevel === "levelX")`
4. Integrate with existing state management

### Adding Analytics

```javascript
// Track drug selections, time spent, etc.
window.gtag?.("event", "drug_selected", { drugId, level: 1 });
```

### Offline Support

- Cache drug dataset in localStorage
- Service Worker for offline functionality
- Sync when back online

---

**Architecture Version**: 1.0  
**Last Updated**: 2026-02-18  
**Maintainer**: AI-powered Education Platform Team
