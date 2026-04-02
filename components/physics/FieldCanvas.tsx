'use client';

import React, { useMemo } from 'react';
import { ChargeData, generateFieldLine, Point } from '@/lib/physics';

interface FieldCanvasProps {
  charges: ChargeData[];
  width: number;
  height: number;
  linesPerCharge?: number;
}

export const FieldCanvas: React.FC<FieldCanvasProps> = ({
  charges,
  width,
  height,
  linesPerCharge = 12,
}) => {
  const fieldLines = useMemo(() => {
    const lines: Point[][] = [];

    // Only start lines from positive charges
    const positiveCharges = charges.filter(c => c.strength > 0);

    for (const charge of positiveCharges) {
      for (let i = 0; i < linesPerCharge; i++) {
        const angle = (i * 2 * Math.PI) / linesPerCharge;
        const radius = 25; // Slightly outside the charge radius (24px)
        const startPoint: Point = {
          x: charge.x + radius * Math.cos(angle),
          y: charge.y + radius * Math.sin(angle),
        };

        const line = generateFieldLine(startPoint, charges, 5, 400);
        lines.push(line);
      }
    }

    // Optionally start lines from negative charges in reverse?
    // In physics, lines go from + to -. If we only start from +, we might miss some that come from infinity to -.
    // But for a simple visualization, starting from + is often enough.
    const negativeCharges = charges.filter(c => c.strength < 0);
    // If there are no positive charges, we might want to start lines from infinity towards negative ones.
    // Or just start from negative charges in reverse.
    if (positiveCharges.length === 0) {
      for (const charge of negativeCharges) {
        for (let i = 0; i < linesPerCharge; i++) {
          const angle = (i * 2 * Math.PI) / linesPerCharge;
          const radius = 25;
          const startPoint: Point = {
            x: charge.x + radius * Math.cos(angle),
            y: charge.y + radius * Math.sin(angle),
          };

          const line = generateFieldLine(startPoint, charges, 5, 400, true);
          lines.push(line);
        }
      }
    }

    return lines;
  }, [charges, linesPerCharge]);

  const paths = useMemo(() => {
    return fieldLines.map((line, index) => {
      if (line.length < 2) return null;
      const d = `M ${line[0].x} ${line[0].y} ${line.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')}`;
      return (
        <path
          key={index}
          d={d}
          fill="none"
          stroke="rgba(0, 0, 0, 0.2)"
          strokeWidth="1.5"
          className="dark:stroke-white/20"
        />
      );
    });
  }, [fieldLines]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute top-0 left-0 pointer-events-none"
    >
      {paths}
    </svg>
  );
};
