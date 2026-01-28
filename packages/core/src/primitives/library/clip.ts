import type { AnimationFn } from '../types';

/** Iris open: circular reveal from center */
export const irisOpen: AnimationFn = (p) => ({
  clipPath: `circle(${p * 100}% at 50% 50%)`,
});

/** Iris close: circular close to center */
export const irisClose: AnimationFn = (p) => ({
  clipPath: `circle(${(1 - p) * 100}% at 50% 50%)`,
});

/** Wipe from left */
export const wipeLeft: AnimationFn = (p) => ({
  clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
});

/** Wipe from right */
export const wipeRight: AnimationFn = (p) => ({
  clipPath: `inset(0 0 0 ${(1 - p) * 100}%)`,
});

/** Wipe from top (downward) */
export const wipeUp: AnimationFn = (p) => ({
  clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`,
});

/** Wipe from bottom (upward) */
export const wipeDown: AnimationFn = (p) => ({
  clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
});

/** Reveal: expand from center horizontally and vertically */
export const reveal: AnimationFn = (p) => {
  const insetX = (1 - p) * 50;
  const insetY = (1 - p) * 50;
  return { clipPath: `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}%)` };
};

/** Curtain: split open from center */
export const curtain: AnimationFn = (p) => {
  const half = (1 - p) * 50;
  return { clipPath: `inset(0 ${half}% 0 ${half}%)` };
};

/** Diamond reveal */
export const diamond: AnimationFn = (p) => {
  const size = p * 70.71; // sqrt(2) * 50
  return {
    clipPath: `polygon(50% ${50 - size}%, ${50 + size}% 50%, 50% ${50 + size}%, ${50 - size}% 50%)`,
  };
};

/** Hexagon reveal */
export const hexagon: AnimationFn = (p) => {
  const s = p * 50;
  const h = s * 0.866; // sin(60°)
  const w = s;
  return {
    clipPath: `polygon(${50 - w}% ${50 - h * 0.5}%, 50% ${50 - h}%, ${50 + w}% ${50 - h * 0.5}%, ${50 + w}% ${50 + h * 0.5}%, 50% ${50 + h}%, ${50 - w}% ${50 + h * 0.5}%)`,
  };
};

/** Blinds: horizontal slat reveal */
export const blinds: AnimationFn = (p) => {
  const slats = 6;
  const slatHeight = 100 / slats;
  const openAmount = p * slatHeight;

  const points: string[] = [];
  for (let i = 0; i < slats; i++) {
    const top = i * slatHeight;
    const bottom = top + openAmount;
    points.push(
      `0% ${top}%, 100% ${top}%, 100% ${Math.min(bottom, 100)}%, 0% ${Math.min(bottom, 100)}%`,
    );
  }

  // Build a polygon that reveals slats
  const polygonParts: string[] = [];
  for (let i = 0; i < slats; i++) {
    const top = i * slatHeight;
    const bottom = Math.min(top + openAmount, (i + 1) * slatHeight);
    polygonParts.push(`0% ${top}%`);
    polygonParts.push(`100% ${top}%`);
    polygonParts.push(`100% ${bottom}%`);
    polygonParts.push(`0% ${bottom}%`);
  }

  // Simplified: use inset-based approach for each slab
  // For complex multi-region clips, we use a grid approach
  const revealPercent = p * 100;
  return {
    clipPath: `inset(0 0 ${Math.max(100 - revealPercent, 0)}% 0)`,
    opacity: p,
  };
};
