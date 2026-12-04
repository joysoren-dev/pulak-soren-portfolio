"use client";

import React from "react";

interface SteppedEmblemProps {
  className?: string;
  size?: number;
}

/**
 * Geometric stepped polygon motif derived from Pulak Soren's signature
 * Chartreuse-Lime (#CDDF54) to Cobalt (#377BBF) 7-step print-ink spectrum.
 */
export function SteppedEmblem({ className = "", size = 36 }: SteppedEmblemProps) {
  const rings = [
    { color: "#CDDF54", scale: 1.0 },
    { color: "#B1D46D", scale: 0.88 },
    { color: "#94C97F", scale: 0.76 },
    { color: "#78BB97", scale: 0.64 },
    { color: "#5AA1AD", scale: 0.52 },
    { color: "#3395C1", scale: 0.4 },
    { color: "#377BBF", scale: 0.28 },
  ];

  // Outer 10-sided arch/decagon silhouette with bottom V-notch matching reference
  const basePoints = [
    [-22, -46],
    [22, -46],
    [54, -22],
    [62, 14],
    [46, 44],
    [16, 62],
    [0, 34],
    [-16, 62],
    [-46, 44],
    [-62, 14],
    [-54, -22],
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="-68 -54 136 124"
      className={className}
      aria-hidden="true"
    >
      {rings.map((ring) => {
        const anchorY = 62;
        const pts = basePoints
          .map(([x, y]) => {
            const sx = x * ring.scale;
            const sy = anchorY - (anchorY - y) * ring.scale;
            return `${sx.toFixed(1)},${sy.toFixed(1)}`;
          })
          .join(" ");
        return <polygon key={ring.color} points={pts} fill={ring.color} />;
      })}
    </svg>
  );
}

