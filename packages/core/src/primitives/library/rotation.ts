import type { AnimationFn } from '../types';

/** Spin in from rotated state */
export const spinIn: AnimationFn = (p) => ({
  rotate: (1 - p) * -360,
  opacity: p,
});

/** Spin out */
export const spinOut: AnimationFn = (p) => ({
  rotate: p * 360,
  opacity: 1 - p,
});

/** Tilt: slight rotation */
export const tilt: AnimationFn = (p) => ({
  rotate: Math.sin(p * Math.PI) * 12,
});

/** Wobble: oscillating rotation */
export const wobble: AnimationFn = (p) => ({
  rotate: Math.sin(p * Math.PI * 4) * (1 - p) * 20,
});

/** Rock: pendulum-like rocking */
export const rock: AnimationFn = (p) => ({
  rotate: Math.sin(p * Math.PI * 2) * 15,
});

/** Flip: 180-degree rotation around Y axis */
export const flip: AnimationFn = (p) => ({
  rotateY: p * 180,
});

/** Spiral in: rotate while scaling up */
export const spiralIn: AnimationFn = (p) => ({
  rotate: (1 - p) * -720,
  scaleX: p,
  scaleY: p,
  opacity: p,
});

/** Pendulum: swinging from a point */
export const pendulum: AnimationFn = (p) => ({
  rotate: Math.sin(p * Math.PI * 2) * 30 * Math.exp(-p * 2),
  originX: 0.5,
  originY: 0,
});
