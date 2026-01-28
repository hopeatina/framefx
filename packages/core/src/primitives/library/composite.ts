import type { AnimationFn } from '../types';

/** Pop in: scale up with fade and overshoot */
export const popIn: AnimationFn = (p) => {
  const scale = p < 0.7
    ? p / 0.7 * 1.15
    : 1.15 - (p - 0.7) / 0.3 * 0.15;
  return {
    scaleX: scale,
    scaleY: scale,
    opacity: Math.min(p * 2, 1),
  };
};

/** Pop out: scale down with fade */
export const popOut: AnimationFn = (p) => ({
  scaleX: 1 - p * 0.3,
  scaleY: 1 - p * 0.3,
  opacity: 1 - p,
});

/** Bounce in: drop with bounce */
export const bounceIn: AnimationFn = (p) => {
  let scale: number;
  if (p < 0.4) {
    scale = p / 0.4;
  } else if (p < 0.7) {
    scale = 1 + (p - 0.4) / 0.3 * 0.1;
  } else if (p < 0.85) {
    scale = 1.1 - (p - 0.7) / 0.15 * 0.15;
  } else {
    scale = 0.95 + (p - 0.85) / 0.15 * 0.05;
  }
  return {
    scaleX: scale,
    scaleY: scale,
    opacity: Math.min(p * 3, 1),
    y: (1 - p) * -30 * (p < 0.4 ? 1 : 0),
  };
};

/** Materialise: blur + scale + fade in */
export const materialise: AnimationFn = (p) => ({
  opacity: p,
  scaleX: 0.9 + p * 0.1,
  scaleY: 0.9 + p * 0.1,
  blur: (1 - p) * 10,
});

/** Slide and fade combined */
export const slideAndFade: AnimationFn = (p) => ({
  opacity: p,
  y: (1 - p) * 30,
});

/** Dissolve: opacity + slight scale */
export const dissolve: AnimationFn = (p) => ({
  opacity: p,
  scaleX: 0.98 + p * 0.02,
  scaleY: 0.98 + p * 0.02,
  blur: (1 - p) * 4,
});

/** Drop in: fall from above with slight bounce */
export const dropIn: AnimationFn = (p) => {
  let y: number;
  if (p < 0.6) {
    y = (1 - p / 0.6) * -80;
  } else if (p < 0.8) {
    y = ((p - 0.6) / 0.2) * 10;
  } else {
    y = 10 * (1 - (p - 0.8) / 0.2);
  }
  return {
    y,
    opacity: Math.min(p * 2, 1),
  };
};

/** Zoom blur: scale up with radial blur feel */
export const zoomBlur: AnimationFn = (p) => ({
  scaleX: 0.5 + p * 0.5,
  scaleY: 0.5 + p * 0.5,
  blur: (1 - p) * 15,
  opacity: p,
});

/** Glitch in: offset flicker effect */
export const glitchIn: AnimationFn = (p) => {
  const glitchAmount = (1 - p) * 20;
  const flicker = Math.sin(p * 47) * Math.sin(p * 93);
  return {
    x: flicker * glitchAmount,
    opacity: p > 0.1 ? 1 : 0,
    clipPath: p < 0.8
      ? `inset(${Math.abs(Math.sin(p * 37)) * 30}% 0 ${Math.abs(Math.cos(p * 53)) * 30}% 0)`
      : undefined,
  };
};

/** Typewriter reveal: character-by-character clip */
export const typewriterReveal: AnimationFn = (p) => ({
  clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
});
