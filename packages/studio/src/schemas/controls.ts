import { z } from 'zod';
import {
  durationSchema,
  easeSchema,
  enterPresetSchema,
  springPresetSchema,
  distanceSchema,
  scaleSchema,
  rotateSchema,
  blurSchema,
} from './tokens';

// ─────────────────────────────────────────────────────────────────────────────
// Component-Level Studio Control Schemas
// These schemas can be used with Remotion's `schema` prop on <Composition>
// to automatically generate Studio UI controls.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Animation entry control schema for Studio.
 * Exposes preset, timing, and easing selectors.
 */
export const animationEntryControlSchema = z.object({
  preset: enterPresetSchema.default('fade'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal')
    .describe('Animation duration'),
  delay: z.number().min(0).max(300).default(0).describe('Delay in frames'),
  easing: easeSchema.default('easeOut').describe('Easing curve'),
  spring: springPresetSchema.optional().describe('Use spring physics instead of easing'),
}).describe('Animation entry controls');

/**
 * Fade component Studio control schema.
 */
export const fadeControlSchema = z.object({
  from: z.number().min(0).max(1).default(0).describe('Starting opacity'),
  to: z.number().min(0).max(1).default(1).describe('Ending opacity'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
  easing: easeSchema.default('easeOut'),
}).describe('Fade animation Studio controls');

/**
 * Slide component Studio control schema.
 */
export const slideControlSchema = z.object({
  direction: z.enum(['up', 'down', 'left', 'right']).default('up')
    .describe('Slide direction'),
  distance: z.union([distanceSchema, z.number().min(0).max(1000)])
    .default('md')
    .describe('Slide distance'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
  easing: easeSchema.default('easeOut'),
  fade: z.boolean().default(true).describe('Combine with fade'),
}).describe('Slide animation Studio controls');

/**
 * Scale component Studio control schema.
 */
export const scaleControlSchema = z.object({
  from: z.union([scaleSchema, z.number().min(0).max(3)])
    .default('medium')
    .describe('Starting scale'),
  to: z.union([scaleSchema, z.number().min(0).max(3)])
    .default(1)
    .describe('Ending scale'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
  easing: easeSchema.default('easeOut'),
  fade: z.boolean().default(true).describe('Combine with fade'),
}).describe('Scale animation Studio controls');

/**
 * Rotate component Studio control schema.
 */
export const rotateControlSchema = z.object({
  degrees: z.union([rotateSchema, z.number().min(-360).max(360)])
    .default('subtle')
    .describe('Rotation amount'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
  easing: easeSchema.default('easeOut'),
  fade: z.boolean().default(true).describe('Combine with fade'),
}).describe('Rotate animation Studio controls');

/**
 * Blur component Studio control schema.
 */
export const blurControlSchema = z.object({
  from: z.union([blurSchema, z.number().min(0).max(100)])
    .default('soft')
    .describe('Starting blur'),
  to: z.union([blurSchema, z.number().min(0).max(100)])
    .default(0)
    .describe('Ending blur'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
  easing: easeSchema.default('easeOut'),
  fade: z.boolean().default(true).describe('Combine with fade'),
}).describe('Blur animation Studio controls');

/**
 * Lower third component Studio control schema.
 */
export const lowerThirdControlSchema = z.object({
  name: z.string().default('Name').describe('Primary text'),
  title: z.string().default('Title').describe('Secondary text'),
  accentColor: z.string().default('#3b82f6').describe('Accent bar color'),
  textColor: z.string().default('#ffffff').describe('Text color'),
  backgroundColor: z.string().default('rgba(0,0,0,0.75)').describe('Background'),
  position: z.enum(['left', 'center', 'right']).default('left')
    .describe('Horizontal position'),
  enterPreset: enterPresetSchema.default('slide-right')
    .describe('Entry animation'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
}).describe('Lower third Studio controls');

/**
 * Title card component Studio control schema.
 */
export const titleCardControlSchema = z.object({
  title: z.string().default('Title').describe('Main title'),
  subtitle: z.string().optional().describe('Subtitle text'),
  backgroundColor: z.string().default('#000000').describe('Background color'),
  textColor: z.string().default('#ffffff').describe('Text color'),
  accentColor: z.string().default('#3b82f6').describe('Accent color'),
  enterPreset: enterPresetSchema.default('fade').describe('Entry animation'),
  duration: z.union([durationSchema, z.number().int().min(1).max(300)])
    .default('normal'),
  delay: z.number().min(0).max(300).default(0),
}).describe('Title card Studio controls');

// ─── Inferred Types ───

export type AnimationEntryControls = z.infer<typeof animationEntryControlSchema>;
export type FadeControls = z.infer<typeof fadeControlSchema>;
export type SlideControls = z.infer<typeof slideControlSchema>;
export type ScaleControls = z.infer<typeof scaleControlSchema>;
export type RotateControls = z.infer<typeof rotateControlSchema>;
export type BlurControls = z.infer<typeof blurControlSchema>;
export type LowerThirdControls = z.infer<typeof lowerThirdControlSchema>;
export type TitleCardControls = z.infer<typeof titleCardControlSchema>;
