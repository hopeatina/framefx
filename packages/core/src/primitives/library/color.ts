import type { AnimationFn } from '../types';

/** Shift hue across the spectrum */
export const colorShift: AnimationFn = (p) => ({
  hueRotate: p * 360,
});

/** Flash a color: bright then return */
export const flashColor: AnimationFn = (p) => ({
  brightness: 1 + Math.sin(p * Math.PI) * 1.5,
  saturate: 1 + Math.sin(p * Math.PI) * 0.5,
});

/** Desaturate: color to grayscale */
export const desaturate: AnimationFn = (p) => ({
  saturate: 1 - p,
  grayscale: p,
});

/** Warm shift: towards warm tones */
export const warmShift: AnimationFn = (p) => ({
  hueRotate: p * -20,
  saturate: 1 + p * 0.2,
  sepia: p * 0.3,
});

/** Cool shift: towards cool tones */
export const coolShift: AnimationFn = (p) => ({
  hueRotate: p * 20,
  saturate: 1 - p * 0.1,
  brightness: 1 + p * 0.05,
});

/** Invert shift: normal to inverted */
export const invertShift: AnimationFn = (p) => ({
  invert: p,
});
