import type { AnimationFn } from '../types';

/** Focus in: blur to sharp */
export const focusIn: AnimationFn = (p) => ({
  blur: (1 - p) * 20,
});

/** Focus out: sharp to blur */
export const focusOut: AnimationFn = (p) => ({
  blur: p * 20,
});

/** Defocus: blur then return to sharp */
export const defocus: AnimationFn = (p) => ({
  blur: Math.sin(p * Math.PI) * 15,
});

/** Rack focus: shift focus between planes */
export const rackFocus: AnimationFn = (p) => ({
  blur: Math.abs(Math.sin(p * Math.PI * 2)) * 10,
});

/** Soft pulse: gentle blur oscillation */
export const softPulse: AnimationFn = (p) => ({
  blur: Math.sin(p * Math.PI * 2) * 3 + 3,
});

/** Motion blur: directional blur effect */
export const motionBlur: AnimationFn = (p) => ({
  blur: Math.sin(p * Math.PI) * 8,
  x: Math.sin(p * Math.PI) * 5,
});
