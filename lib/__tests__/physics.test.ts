import { describe, it, expect } from 'vitest';
import { calculateElectricField, generateFieldLine, ChargeData } from '../physics';

describe('Physics Utils', () => {
  const charges: ChargeData[] = [
    { id: 'q1', x: 0, y: 0, strength: 1 },
    { id: 'q2', x: 100, y: 0, strength: -1 },
  ];

  it('calculates electric field correctly', () => {
    // At midpoint (50, 0), both charges push/pull in +x direction
    const field = calculateElectricField({ x: 50, y: 0 }, charges);
    expect(field.vx).toBeGreaterThan(0);
    expect(field.vy).toBeCloseTo(0);
  });

  it('generates a field line', () => {
    const line = generateFieldLine({ x: 10, y: 0 }, charges, 5, 10);
    expect(line.length).toBeGreaterThan(1);
    expect(line[1].x).toBeGreaterThan(line[0].x); // Moving towards q2
  });

  it('stops near a charge', () => {
    const line = generateFieldLine({ x: 90, y: 0 }, charges, 5, 10);
    // Should stop quickly because it's near q2 (distance < 20)
    expect(line.length).toBeLessThan(10);
  });
});
