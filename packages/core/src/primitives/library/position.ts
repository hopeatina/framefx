import type { AnimationFn } from '../types';

/** Create a slide animation with a configurable distance */
function createSlide(xDir: number, yDir: number, distance = 40): AnimationFn {
  return (p) => ({
    x: xDir * distance * (1 - p),
    y: yDir * distance * (1 - p),
  });
}

/** Slide up into position */
export const slideUp: AnimationFn = (p) => ({ y: 40 * (1 - p) });

/** Factory: create slideUp with custom distance */
export function slideUpBy(distance = 40): AnimationFn {
  return createSlide(0, 1, distance);
}

/** Slide down into position */
export const slideDown: AnimationFn = (p) => ({ y: -40 * (1 - p) });

/** Factory: create slideDown with custom distance */
export function slideDownBy(distance = 40): AnimationFn {
  return createSlide(0, -1, distance);
}

/** Slide left into position */
export const slideLeft: AnimationFn = (p) => ({ x: 40 * (1 - p) });

/** Factory: create slideLeft with custom distance */
export function slideLeftBy(distance = 40): AnimationFn {
  return createSlide(1, 0, distance);
}

/** Slide right into position */
export const slideRight: AnimationFn = (p) => ({ x: -40 * (1 - p) });

/** Factory: create slideRight with custom distance */
export function slideRightBy(distance = 40): AnimationFn {
  return createSlide(-1, 0, distance);
}

/** Slow directional drift */
export const drift: AnimationFn = (p) => ({
  x: Math.sin(p * Math.PI * 2) * 10,
  y: Math.cos(p * Math.PI * 2) * 5,
});

/** Bounce: drop and bounce */
export const bounce: AnimationFn = (p) => {
  const t = p;
  let y: number;
  if (t < 0.36) {
    y = -(1 - (t / 0.36) ** 2);
  } else if (t < 0.64) {
    const bt = (t - 0.36) / 0.28;
    y = -(0.3 * (1 - (bt * 2 - 1) ** 2));
  } else if (t < 0.85) {
    const bt = (t - 0.64) / 0.21;
    y = -(0.1 * (1 - (bt * 2 - 1) ** 2));
  } else {
    y = 0;
  }
  return { y: y * 60 };
};

/** Rapid side-to-side shake */
export const shake: AnimationFn = (p) => ({
  x: Math.sin(p * Math.PI * 8) * (1 - p) * 15,
});

/** Orbital circular motion */
export const orbit: AnimationFn = (p) => ({
  x: Math.cos(p * Math.PI * 2) * 20,
  y: Math.sin(p * Math.PI * 2) * 20,
});

/** Nervous jitter */
export const jitter: AnimationFn = (p) => ({
  x: (Math.sin(p * 173.7) + Math.sin(p * 271.3)) * 3,
  y: (Math.cos(p * 197.1) + Math.cos(p * 313.7)) * 3,
});
