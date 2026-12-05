import test from 'node:test';
import assert from 'node:assert/strict';
import { getQualitySettings } from '../src/scene/quality.ts';

test('high quality caps device pixel ratio while retaining the detailed scene', () => {
  assert.deepEqual(getQualitySettings('high', 2), {
    pixelRatio: 1.5,
    starCount: 620,
    sphereSegments: 32,
  });
});

test('low quality reduces pixels, stars, and geometry on weaker devices', () => {
  assert.deepEqual(getQualitySettings('low', 2), {
    pixelRatio: 1,
    starCount: 180,
    sphereSegments: 16,
  });
  assert.equal(getQualitySettings('low', 0.75).pixelRatio, 0.75);
});
