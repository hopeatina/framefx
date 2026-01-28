import { z } from 'zod';

export const noiseEffectSchema = z.object({
  type: z.literal('noise'),
  intensity: z.union([
    z.enum(['subtle', 'film', 'gritty', 'heavy']),
    z.number().min(0).max(1),
  ]),
  animated: z.boolean().optional(),
  seed: z.number().int().optional(),
}).describe('Noise/grain effect configuration');

export const gradientEffectSchema = z.object({
  type: z.literal('gradient'),
  colors: z.array(z.string()).min(2).max(10),
  gradientType: z.enum(['linear', 'radial']).optional(),
  angle: z.number().min(0).max(360).optional(),
  animate: z.boolean().optional(),
}).describe('Gradient effect configuration');

export const vignetteEffectSchema = z.object({
  type: z.literal('vignette'),
  intensity: z.number().min(0).max(1),
  color: z.string().optional(),
}).describe('Vignette effect configuration');

export const glowEffectSchema = z.object({
  type: z.literal('glow'),
  color: z.string().optional(),
  intensity: z.number().min(0).max(100),
  opacity: z.number().min(0).max(1).optional(),
}).describe('Glow effect configuration');

export const colorOverlayEffectSchema = z.object({
  type: z.literal('colorOverlay'),
  color: z.string(),
  opacity: z.number().min(0).max(1),
  blendMode: z.string().optional(),
}).describe('Color overlay effect configuration');

export const effectSchema = z.discriminatedUnion('type', [
  noiseEffectSchema,
  gradientEffectSchema,
  vignetteEffectSchema,
  glowEffectSchema,
  colorOverlayEffectSchema,
]).describe('Any visual effect configuration');

export type Effect = z.infer<typeof effectSchema>;
