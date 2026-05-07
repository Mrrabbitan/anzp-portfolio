"use client";

import { useMemo } from "react";

/**
 * Decorative background — synthetic factor heatmap rendered with SVG cells.
 * Deterministic seed → no hydration mismatch.
 */
export function FactorGridBg({
  cols = 28,
  rows = 12,
  className = ""
}: {
  cols?: number;
  rows?: number;
  className?: string;
}) {
  const cells = useMemo(() => {
    const xs: { x: number; y: number; v: number }[] = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        // pseudo-random but deterministic
        const v = Math.abs(Math.sin((x * 12.9898 + y * 78.233) * 1.0)) % 1;
        xs.push({ x, y, v });
      }
    }
    return xs;
  }, [cols, rows]);

  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.16] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] ${className}`}
      viewBox={`0 0 ${cols} ${rows}`}
      preserveAspectRatio="none"
    >
      {cells.map(({ x, y, v }, i) => (
        <rect
          key={i}
          x={x + 0.08}
          y={y + 0.08}
          width={0.84}
          height={0.84}
          rx={0.12}
          fill={
            v > 0.85
              ? "#8b5cf6"
              : v > 0.6
              ? "#6366f1"
              : v > 0.35
              ? "#3b82f6"
              : "#1e293b"
          }
          opacity={0.18 + v * 0.6}
        />
      ))}
    </svg>
  );
}
