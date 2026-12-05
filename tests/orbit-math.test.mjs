import test from 'node:test';
import assert from 'node:assert/strict';
import { getOrbitPosition } from '../src/scene/orbit-math.ts';

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not close to ${expected}`);
}

test('getOrbitPosition maps zero and quarter-turn phases to the XZ plane', () => {
  const start = getOrbitPosition(0, 10);
  close(start.x, 10);
  close(start.z, 0);
  const quarter = getOrbitPosition(Math.PI / 2, 10);
  close(quarter.x, 0);
  close(quarter.z, 10);
});

test('getOrbitPosition handles negative phase and zero radius', () => {
  const backwards = getOrbitPosition(-Math.PI / 2, 4);
  close(backwards.x, 0);
  close(backwards.z, -4);
  assert.deepEqual(getOrbitPosition(2.3, 0), { x: 0, z: 0 });
});
