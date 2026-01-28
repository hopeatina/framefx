import type { AnimationFn } from '../types';

/** Glow in: build up glow */
export const glowIn: AnimationFn = (p) => ({
  glowRadius: p * 20,
  glowIntensity: p,
});

/** Glow out: fade glow away */
export const glowOut: AnimationFn = (p) => ({
  glowRadius: (1 - p) * 20,
  glowIntensity: 1 - p,
});

/** Pulsating glow */
export const pulsateGlow: AnimationFn = (p) => ({
  glowRadius: 10 + Math.sin(p * Math.PI * 2) * 10,
  glowIntensity: 0.5 + Math.sin(p * Math.PI * 2) * 0.5,
});

/** Neon flicker: rapid glow variations */
export const neonFlicker: AnimationFn = (p) => {
  const flick = Math.abs(Math.sin(p * 47.3) * Math.sin(p * 83.7));
  return {
    glowRadius: 15 * flick,
    glowIntensity: 0.3 + flick * 0.7,
    brightness: 1 + flick * 0.3,
  };
};

/** Shimmer: gentle glow wave */
export const shimmer: AnimationFn = (p) => ({
  glowRadius: 8 + Math.sin(p * Math.PI * 4) * 8,
  glowIntensity: 0.3 + Math.sin(p * Math.PI * 4) * 0.3,
  brightness: 1 + Math.sin(p * Math.PI * 4) * 0.1,
});

/** Breathing glow: slow pulsation */
export const breatheGlow: AnimationFn = (p) => ({
  glowRadius: 10 + Math.sin(p * Math.PI * 2) * 5,
  glowIntensity: 0.6 + Math.sin(p * Math.PI * 2) * 0.4,
});
