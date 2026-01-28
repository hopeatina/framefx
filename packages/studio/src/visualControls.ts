import { z } from 'zod';

// ─── Duration Control Schema ───
// Adjustable duration values (in frames) for Studio props panel
export const durationControlSchema = z.object({
  fast: z.number().min(1).max(30).default(8),
  normal: z.number().min(5).max(60).default(15),
  slow: z.number().min(10).max(120).default(30),
  enter: z.number().min(1).max(60).default(15),
  exit: z.number().min(1).max(60).default(10),
}).describe('Duration token controls');

// ─── Easing Control Schema ───
// Easing preset selector for Studio props panel
export const easingControlSchema = z.object({
  preset: z.enum([
    'linear', 'easeIn', 'easeOut', 'easeInOut',
    'sharp', 'smooth', 'snappy', 'playful', 'dramatic',
  ]).default('easeOut'),
}).describe('Easing curve controls');

// ─── Spring Control Schema ───
// Spring physics parameters for Studio props panel
export const springControlSchema = z.object({
  stiffness: z.number().min(50).max(500).default(180),
  damping: z.number().min(5).max(50).default(12),
  mass: z.number().min(0.1).max(5).default(1),
}).describe('Spring physics controls');

// ─── Stagger Control Schema ───
// Stagger timing for Studio props panel
export const staggerControlSchema = z.object({
  delay: z.number().min(1).max(30).default(4),
  pattern: z.enum([
    'linear', 'easeOut', 'easeIn', 'center', 'edges', 'random',
  ]).default('linear'),
}).describe('Stagger timing controls');

// ─── Distance Control Schema ───
// Pixel-based distance overrides for Studio props panel
export const distanceControlSchema = z.object({
  xs: z.number().min(1).max(32).default(8),
  sm: z.number().min(4).max(64).default(16),
  md: z.number().min(8).max(128).default(32),
  lg: z.number().min(16).max(256).default(64),
  xl: z.number().min(32).max(512).default(128),
}).describe('Distance token controls');

// ─── Scale Control Schema ───
// Scale factor overrides for Studio props panel
export const scaleControlSchema = z.object({
  subtle: z.number().min(0.5).max(1).default(0.95),
  small: z.number().min(0.3).max(1).default(0.85),
  medium: z.number().min(0.1).max(1).default(0.7),
  pop: z.number().min(1).max(1.5).default(1.05),
  grow: z.number().min(1).max(2).default(1.2),
}).describe('Scale token controls');

// ─── FX Control Schema ───
// Visual effects overrides for Studio props panel
export const fxControlSchema = z.object({
  blur: z.object({
    subtle: z.number().min(0).max(8).default(2),
    soft: z.number().min(2).max(24).default(8),
    medium: z.number().min(4).max(48).default(16),
    heavy: z.number().min(8).max(96).default(32),
  }),
  grain: z.object({
    subtle: z.number().min(0).max(0.1).step(0.01).default(0.02),
    film: z.number().min(0.01).max(0.2).step(0.01).default(0.05),
    gritty: z.number().min(0.02).max(0.3).step(0.01).default(0.1),
  }),
}).describe('Visual effects controls');

// ─── Combined Token Control Schema ───
// Full Studio panel with all token control groups
export const tokenControlSchema = z.object({
  duration: durationControlSchema,
  easing: easingControlSchema,
  spring: springControlSchema,
  stagger: staggerControlSchema,
  distance: distanceControlSchema.optional(),
  scale: scaleControlSchema.optional(),
  fx: fxControlSchema.optional(),
}).describe('Complete token controls for Remotion Studio');

// ─── Inferred Types ───

export type DurationControls = z.infer<typeof durationControlSchema>;
export type EasingControls = z.infer<typeof easingControlSchema>;
export type SpringControls = z.infer<typeof springControlSchema>;
export type StaggerControls = z.infer<typeof staggerControlSchema>;
export type DistanceControls = z.infer<typeof distanceControlSchema>;
export type ScaleControls = z.infer<typeof scaleControlSchema>;
export type FxControls = z.infer<typeof fxControlSchema>;
export type TokenControls = z.infer<typeof tokenControlSchema>;
