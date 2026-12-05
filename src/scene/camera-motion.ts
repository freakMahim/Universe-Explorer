export function easeCameraProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  const t = Math.min(1, Math.max(0, progress));
  return t * t * (3 - 2 * t);
}
