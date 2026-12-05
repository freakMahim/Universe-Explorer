export type RenderQuality = 'high' | 'low';

export interface QualitySettings {
  pixelRatio: number;
  starCount: number;
  sphereSegments: number;
}

export function getQualitySettings(quality: RenderQuality, devicePixelRatio: number): QualitySettings {
  const highQuality = quality === 'high';
  const ratio = Number.isFinite(devicePixelRatio) ? Math.max(0.75, devicePixelRatio) : 1;
  return {
    pixelRatio: Math.min(ratio, highQuality ? 1.5 : 1),
    starCount: highQuality ? 620 : 180,
    sphereSegments: highQuality ? 32 : 16,
  };
}
