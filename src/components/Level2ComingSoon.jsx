import React from "react";
import { Construction, Layers, BookOpen, Target } from "lucide-react";
import "./Level2ComingSoon.css";

/**
 * Level 2: Therapeutic Matching (Coming Soon)
 * Placeholder component with feature preview
 */

export default function Level2ComingSoon() {
  return (
    <div className="level2-coming-soon">
      <div className="coming-soon-container">
        <div className="coming-soon-header">
          <div className="construction-icon">
            <Construction size={64} />
          </div>
          <h1 className="coming-soon-title">Level 2: Therapeutic Matching</h1>
          <p className="coming-soon-subtitle">Coming Soon</p>
        </div>

        <div className="coming-soon-description">
          <p>
            Level 2 will focus on matching appropriate T2DM medications to specific patient
            comorbidities and clinical contexts. This level bridges the gap between understanding
            drug mechanisms (Level 1) and full clinical integration (Level 3).
          </p>
        </div>

        <div className="planned-features">
          <h2 className="features-title">Planned Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Layers size={32} />
              </div>
              <h3>Multi-Drug Scenarios</h3>
              <p>
                Practice selecting optimal drug combinations based on patient-specific factors and
                comorbidities.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Target size={32} />
              </div>
              <h3>Comorbidity Matching</h3>
              <p>
                Learn which medications are preferred for patients with HFrEF, CKD, ASCVD, and other
                common comorbidities.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <BookOpen size={32} />
              </div>
              <h3>Interactive Cases</h3>
              <p>
                Work through progressively complex cases that require considering contraindications,
                drug interactions, and patient preferences.
              </p>
            </div>
          </div>
        </div>

        <div className="concept-preview">
          <h3>What You'll Learn</h3>
          <ul className="learning-objectives">
            <li>
              <span className="objective-icon">🎯</span>
              How to select GLP-1 RA vs SGLT2i for patients with established ASCVD
            </li>
            <li>
              <span className="objective-icon">🎯</span>
              When to avoid TZDs (heart failure, fluid retention)
            </li>
            <li>
              <span className="objective-icon">🎯</span>
              Adjusting medications based on eGFR thresholds (metformin, DPP-4i dosing)
            </li>
            <li>
              <span className="objective-icon">🎯</span>
              Balancing hypoglycemia risk in elderly patients with irregular meals
            </li>
            <li>
              <span className="objective-icon">🎯</span>
              Incorporating weight loss goals into medication selection
            </li>
            <li>
              <span className="objective-icon">🎯</span>
              Understanding drug interactions and combination therapy strategies
            </li>
          </ul>
        </div>

        <div className="timeline-note">
          <p>
            <strong>Development Status:</strong> Level 2 is currently in the design phase. We're
            working on creating an interactive, case-based learning experience that seamlessly
            connects mechanism understanding with clinical decision-making.
          </p>
          <p className="timeline-update">
            Check back soon for updates! In the meantime, explore <strong>Level 1</strong> to master
            drug mechanisms and <strong>Level 3</strong> for full patient simulation.
          </p>
        </div>
      </div>
    </div>
  );
}
