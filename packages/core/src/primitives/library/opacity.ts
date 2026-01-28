import type { AnimationFn } from '../types';

/** Fade from invisible to visible */
export const fadeIn: AnimationFn = (p) => ({ opacity: p });

/** Fade from visible to invisible */
export const fadeOut: AnimationFn = (p) => ({ opacity: 1 - p });

/** Quick flash: bright then back */
export const flash: AnimationFn = (p) => ({
  opacity: 1,
  brightness: 1 + Math.sin(p * Math.PI) * 2,
});

/** Random flicker effect */
export const flicker: AnimationFn = (p) => {
  const flick = Math.abs(Math.sin(p * 37.7) * Math.sin(p * 73.3));
  return { opacity: 0.3 + flick * 0.7 };
};

/** Fade in then out (symmetric) */
export const fadeInOut: AnimationFn = (p) => ({
  opacity: Math.sin(p * Math.PI),
});

/** Rapid on/off blink */
export const blink: AnimationFn = (p) => ({
  opacity: Math.round(Math.sin(p * Math.PI * 6) * 0.5 + 0.5),
});

/** Dim to a lower opacity */
export const dimTo: AnimationFn = (p) => ({
  opacity: 1 - p * 0.5,
});

/** Pulsating opacity */
export const pulseOpacity: AnimationFn = (p) => ({
  opacity: 0.5 + Math.sin(p * Math.PI * 2) * 0.5,
});
