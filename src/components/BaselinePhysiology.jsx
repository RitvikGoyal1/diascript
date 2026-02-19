import React, { useEffect, useRef } from "react";
import "./BaselinePhysiology.css";

export default function BaselinePhysiology() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // Organ dimensions and positions
    const organs = [
      {
        x: 750,
        y: 100,
        width: 120,
        height: 80,
        color: "#FFEB3B",
        label: "Liver",
      }, // Yellow
      {
        x: 750,
        y: 220,
        width: 120,
        height: 80,
        color: "#FF69B4",
        label: "Pancreas",
      }, // Pink
      {
        x: 750,
        y: 340,
        width: 120,
        height: 80,
        color: "#4A90E2",
        label: "Kidney",
      }, // Blue
      {
        x: 150,
        y: 220,
        width: 120,
        height: 80,
        color: "#FFA500",
        label: "Gut",
      }, // Orange
      {
        x: 150,
        y: 460,
        width: 150,
        height: 80,
        color: "#22C55E",
        label: "Peripheral Tissue",
      }, // Green
    ];

    // Draw organs as rectangles
    organs.forEach((organ) => {
      drawOrganBlock(
        ctx,
        organ.x,
        organ.y,
        organ.width,
        organ.height,
        organ.color,
        organ.label,
      );
    });

    // Blood area (central)
    const bloodX = 450;
    const bloodY = 300;
    drawBloodArea(ctx, bloodX, bloodY);

    // Draw arrows (baseline T2DM state)
    // Liver → Blood: thick red (high glucose output)
    drawArrow(
      ctx,
      organs[0].x + organs[0].width,
      organs[0].y + organs[0].height / 2,
      bloodX - 30,
      bloodY - 80,
      "red",
      8,
      "solid",
      "High HGO",
    );

    // Pancreas → Blood: dashed pink (weak insulin signaling)
    drawArrow(
      ctx,
      organs[1].x + organs[1].width,
      organs[1].y + organs[1].height / 2,
      bloodX - 30,
      bloodY,
      "#FF69B4",
      5,
      "dashed",
      "Weak Insulin",
    );

    // Blood → Peripheral Tissue: thin green (low glucose uptake)
    drawArrow(
      ctx,
      bloodX - 50,
      bloodY + 80,
      organs[4].x + organs[4].width / 2,
      organs[4].y,
      "#22C55E",
      3,
      "solid",
      "Low Uptake",
    );

    // Kidney → Blood: normal blue (normal reabsorption)
    drawArrow(
      ctx,
      organs[2].x + organs[2].width,
      organs[2].y + organs[2].height / 2,
      bloodX + 30,
      bloodY,
      "#4A90E2",
      5,
      "solid",
      "Normal",
    );

    // Gut → Blood: normal orange (normal absorption)
    drawArrow(
      ctx,
      organs[3].x + organs[3].width,
      organs[3].y + organs[3].height / 2,
      bloodX + 50,
      bloodY - 50,
      "#FFA500",
      5,
      "solid",
      "Normal",
    );

    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <div className="baseline-container">
      <div className="baseline-header">
        <h2>Screen 1: Baseline Physiology</h2>
        <p className="baseline-description">
          High hepatic glucose output + insulin resistance → elevated blood
          glucose
        </p>
      </div>

      <canvas
        ref={canvasRef}
        width={1000}
        height={600}
        className="baseline-canvas"
      />

      <div className="baseline-legend">
        <h4>Legend</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div
              className="legend-swatch"
              style={{ backgroundColor: "red", height: "8px" }}
            ></div>
            <span>Red, thick arrow = high glucose flow</span>
          </div>
          <div className="legend-item">
            <div
              className="legend-swatch"
              style={{ backgroundColor: "#22C55E", height: "3px" }}
            ></div>
            <span>Green, thin arrow = low glucose flow</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch legend-dashed"></div>
            <span>Dashed arrow = weak insulin signaling</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function drawOrganBlock(ctx, x, y, width, height, color, label) {
  // Draw rectangle
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);

  // Border
  ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);

  // Label
  ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
  ctx.font = "bold 14px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + width / 2, y + height / 2);
}

function drawBloodArea(ctx, x, y) {
  // Blood circle for reference
  ctx.fillStyle = "rgba(239, 68, 68, 0.08)";
  ctx.beginPath();
  ctx.arc(x, y, 100, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(239, 68, 68, 0.2)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Label
  ctx.fillStyle = "rgba(239, 68, 68, 0.6)";
  ctx.font = "bold 12px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BLOOD", x, y - 5);
  ctx.fillText("(High", x, y + 8);
  ctx.fillText("Glucose)", x, y + 21);
}

function drawArrow(
  ctx,
  fromX,
  fromY,
  toX,
  toY,
  color,
  thickness,
  style,
  label,
) {
  const headlen = 20;
  const angle = Math.atan2(toY - fromY, toX - fromX);

  // Arrow line
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (style === "dashed") {
    ctx.setLineDash([5, 5]);
  }

  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();

  ctx.setLineDash([]); // Reset dash pattern

  // Arrow head
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - headlen * Math.cos(angle - Math.PI / 6),
    toY - headlen * Math.sin(angle - Math.PI / 6),
  );
  ctx.lineTo(
    toX - headlen * Math.cos(angle + Math.PI / 6),
    toY - headlen * Math.sin(angle + Math.PI / 6),
  );
  ctx.closePath();
  ctx.fill();

  // Label
  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2;
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.font = "11px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, midX, midY - 12);
}
