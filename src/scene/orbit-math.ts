export interface OrbitPosition {
  x: number;
  z: number;
}

/** Return a circular, illustrative orbit position on the scene's XZ plane. */
export function getOrbitPosition(phase: number, radius: number): OrbitPosition {
  if (radius === 0) return { x: 0, z: 0 };
  return {
    x: Object.is(Math.cos(phase) * radius, -0) ? 0 : Math.cos(phase) * radius,
    z: Object.is(Math.sin(phase) * radius, -0) ? 0 : Math.sin(phase) * radius,
  };
}
