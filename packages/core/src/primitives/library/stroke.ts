import type { AnimationFn } from '../types';

/** Draw in: reveal stroke progressively */
export const drawIn: AnimationFn = (p) => ({
  strokeDashoffset: 1000 * (1 - p),
  strokeDasharray: 1000,
});

/** Erase out: hide stroke progressively */
export const eraseOut: AnimationFn = (p) => ({
  strokeDashoffset: 1000 * p,
  strokeDasharray: 1000,
});

/** Dash march: animated dashing */
export const dashMarch: AnimationFn = (p) => ({
  strokeDashoffset: p * -200,
  strokeDasharray: 20,
});

/** Stroke pulse: width oscillation */
export const strokePulse: AnimationFn = (p) => ({
  strokeWidth: 2 + Math.sin(p * Math.PI * 2) * 2,
});

/** Stroke grow: increasing width */
export const strokeGrow: AnimationFn = (p) => ({
  strokeWidth: p * 4,
});

/** Stroke shrink: decreasing width */
export const strokeShrink: AnimationFn = (p) => ({
  strokeWidth: (1 - p) * 4,
});
