export interface ChargeData {
  id: string;
  x: number;
  y: number;
  strength: number; // Positive for positive, negative for negative
}

export interface Point {
  x: number;
  y: number;
}

export interface Vector {
  vx: number;
  vy: number;
}

const K = 9e9; // Coulomb's constant, for visualization we might need to scale it

/**
 * Calculates the electric field vector at a given point due to multiple charges.
 */
export function calculateElectricField(point: Point, charges: ChargeData[]): Vector {
  let vx = 0;
  let vy = 0;

  for (const charge of charges) {
    const dx = point.x - charge.x;
    const dy = point.y - charge.y;
    const r2 = dx * dx + dy * dy;
    
    // To avoid infinity at charge location, we use a small epsilon
    const epsilon = 10;
    if (r2 < epsilon * epsilon) continue;

    const r = Math.sqrt(r2);
    // E = k * q / r^2
    // We normalize the unit vector (dx/r, dy/r)
    // So Ex = E * (dx/r) = k * q * dx / r^3
    const factor = (charge.strength) / (r * r2);
    vx += factor * dx;
    vy += factor * dy;
  }

  return { vx, vy };
}

/**
 * Generates a field line starting from a point.
 */
export function generateFieldLine(
  startPoint: Point,
  charges: ChargeData[],
  stepSize: number = 2,
  maxSteps: number = 500,
  isReverse: boolean = false
): Point[] {
  const line: Point[] = [startPoint];
  let current = { ...startPoint };

  for (let i = 0; i < maxSteps; i++) {
    const field = calculateElectricField(current, charges);
    const magnitude = Math.sqrt(field.vx * field.vx + field.vy * field.vy);

    if (magnitude === 0) break;

    const direction = isReverse ? -1 : 1;
    const dx = (field.vx / magnitude) * stepSize * direction;
    const dy = (field.vy / magnitude) * stepSize * direction;

    current = { x: current.x + dx, y: current.y + dy };
    line.push(current);

    // Check if we hit a charge
    let hitCharge = false;
    for (const charge of charges) {
      const dist2 = Math.pow(current.x - charge.x, 2) + Math.pow(current.y - charge.y, 2);
      if (dist2 < 400) { // Radius of charge is ~24px, so distance squared ~576. 20px -> 400.
        hitCharge = true;
        break;
      }
    }
    if (hitCharge) break;
    
    // Boundary check (optional, but good for performance)
    if (current.x < -1000 || current.x > 2000 || current.y < -1000 || current.y > 2000) break;
  }

  return line;
}

/**
 * Calculates a new position relative to a reference charge.
 */
export function calculateRelativePosition(
  reference: Point,
  axis: 'x' | 'y',
  direction: 'positive' | 'negative',
  distance: number
): Point {
  const result = { ...reference };
  const offset = axis === 'x' 
    ? (direction === 'positive' ? distance : -distance)
    : (direction === 'positive' ? distance : -distance);

  if (axis === 'x') {
    result.x += offset;
  } else {
    result.y += offset;
  }

  return result;
}
