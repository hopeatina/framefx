import type { AnimationFn } from '../types';

/** Grow from nothing to full size */
export const growIn: AnimationFn = (p) => ({
  scaleX: p,
  scaleY: p,
});

/** Shrink from full size to nothing */
export const shrinkOut: AnimationFn = (p) => ({
  scaleX: 1 - p,
  scaleY: 1 - p,
});

/** Pop: scale up past 1 then settle */
export const pop: AnimationFn = (p) => {
  const overshoot = 1 + Math.sin(p * Math.PI) * 0.15;
  return { scaleX: overshoot, scaleY: overshoot };
};

/** Breathing: gentle scale oscillation */
export const breathe: AnimationFn = (p) => {
  const scale = 1 + Math.sin(p * Math.PI * 2) * 0.05;
  return { scaleX: scale, scaleY: scale };
};

/** Pulse: sharp scale bump */
export const pulse: AnimationFn = (p) => {
  const scale = 1 + Math.sin(p * Math.PI) * 0.1;
  return { scaleX: scale, scaleY: scale };
};

/** Squeeze: compress horizontally, expand vertically */
export const squeeze: AnimationFn = (p) => {
  const amount = Math.sin(p * Math.PI) * 0.15;
  return {
    scaleX: 1 - amount,
    scaleY: 1 + amount,
  };
};

/** Stretch: expand horizontally, compress vertically */
export const stretch: AnimationFn = (p) => {
  const amount = Math.sin(p * Math.PI) * 0.15;
  return {
    scaleX: 1 + amount,
    scaleY: 1 - amount,
  };
};

/** Elastic scale in with overshoot */
export const elasticIn: AnimationFn = (p) => {
  const elastic = p === 0 ? 0 : p === 1 ? 1 :
    Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
  return { scaleX: elastic, scaleY: elastic };
};
