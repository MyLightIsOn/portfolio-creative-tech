/** Index of the star nearest (x, y) within maxPx. positions holds x,y pairs; NaN means hidden. */
export function pickNearest(positions: Float32Array, x: number, y: number, maxPx = 10): number | null {
  let best: number | null = null;
  let bestDistance = maxPx * maxPx;
  for (let i = 0; i < positions.length; i += 2) {
    const distance = (positions[i] - x) ** 2 + (positions[i + 1] - y) ** 2;
    if (distance <= bestDistance) {
      best = i / 2;
      bestDistance = distance;
    }
  }
  return best;
}
