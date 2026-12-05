export interface MotionPolicy {
  animateObjects: boolean;
  animateCamera: boolean;
  animateAmbient: boolean;
  dampOrbitControls: boolean;
  renderContinuously: boolean;
}

export function getMotionPolicy(reducedMotion: boolean): MotionPolicy {
  const enabled = !reducedMotion;
  return {
    animateObjects: enabled,
    animateCamera: enabled,
    animateAmbient: enabled,
    dampOrbitControls: enabled,
    renderContinuously: enabled,
  };
}

export function getMotionToggleState(reducedMotion: boolean, paused: boolean) {
  if (reducedMotion) {
    return {
      disabled: true,
      label: 'Motion reduced by system settings',
      title: 'Reduced motion is enabled in system settings',
    };
  }
  return paused
    ? { disabled: false, label: 'Resume orbital animation', title: 'Resume motion' }
    : { disabled: false, label: 'Pause orbital animation', title: 'Pause motion' };
}
