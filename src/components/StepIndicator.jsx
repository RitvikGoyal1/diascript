import React from "react";
import { STEP_CONFIG } from "../constants";

export default function StepIndicator({ currentStep, completedSteps }) {
  return (
    <div className="flex items-center gap-2">
      {STEP_CONFIG.map((cfg, idx) => {
        const isCompleted = completedSteps.includes(cfg.step);
        const isActive = currentStep === cfg.step;
        const isLocked = !isCompleted && !isActive;

        return (
          <React.Fragment key={cfg.step}>
            <div className="flex flex-col items-center">
              <div
                style={{
                  backgroundColor: isCompleted
                    ? "#16a34a"
                    : isActive
                      ? cfg.color
                      : "#e2e8f0",
                  borderColor: isCompleted
                    ? "#16a34a"
                    : isActive
                      ? cfg.color
                      : "#cbd5e1",
                  color: isCompleted || isActive ? "white" : "#94a3b8",
                }}
                className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300"
              >
                {isCompleted ? "✓" : cfg.step}
              </div>
              <span
                style={{
                  color: isActive
                    ? cfg.color
                    : isCompleted
                      ? "#16a34a"
                      : "#94a3b8",
                }}
                className="text-xs font-medium mt-1 whitespace-nowrap"
              >
                {cfg.label}
              </span>
            </div>
            {idx < STEP_CONFIG.length - 1 && (
              <div
                style={{
                  backgroundColor: completedSteps.includes(cfg.step)
                    ? "#16a34a"
                    : "#e2e8f0",
                }}
                className="flex-1 h-0.5 mb-4 min-w-8 transition-all duration-500"
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
