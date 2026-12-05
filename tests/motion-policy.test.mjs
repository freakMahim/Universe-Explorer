import test from 'node:test';
import assert from 'node:assert/strict';
import { getMotionPolicy, getMotionToggleState } from '../src/scene/motion-policy.ts';

test('reduced-motion policy disables continuous scene motion and camera damping', () => {
  assert.deepEqual(getMotionPolicy(true), {
    animateObjects: false,
    animateCamera: false,
    animateAmbient: false,
    dampOrbitControls: false,
    renderContinuously: false,
  });
});

test('normal motion policy retains the illustrative scene animations', () => {
  assert.deepEqual(getMotionPolicy(false), {
    animateObjects: true,
    animateCamera: true,
    animateAmbient: true,
    dampOrbitControls: true,
    renderContinuously: true,
  });
});

test('reduced-motion state disables the pause control and gives it a clear label', () => {
  assert.deepEqual(getMotionToggleState(true, false), {
    disabled: true,
    label: 'Motion reduced by system settings',
    title: 'Reduced motion is enabled in system settings',
  });
});

test('pause control reflects manual pause and play states when system motion is allowed', () => {
  assert.deepEqual(getMotionToggleState(false, true), {
    disabled: false,
    label: 'Resume orbital animation',
    title: 'Resume motion',
  });
  assert.deepEqual(getMotionToggleState(false, false), {
    disabled: false,
    label: 'Pause orbital animation',
    title: 'Pause motion',
  });
});
