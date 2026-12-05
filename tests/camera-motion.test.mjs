import test from 'node:test';
import assert from 'node:assert/strict';
import { easeCameraProgress } from '../src/scene/camera-motion.ts';

test('camera transition easing starts, centers, and finishes smoothly', () => {
  assert.equal(easeCameraProgress(0), 0);
  assert.equal(easeCameraProgress(0.5), 0.5);
  assert.equal(easeCameraProgress(1), 1);
});

test('camera transition easing clamps progress to its finite range', () => {
  assert.equal(easeCameraProgress(-1), 0);
  assert.equal(easeCameraProgress(2), 1);
  assert.equal(easeCameraProgress(Number.NaN), 0);
});
