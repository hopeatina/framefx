import { z } from 'zod';
import {
  durationSchema as durationEnumSchema,
  easeSchema,
  springPresetSchema,
  enterPresetSchema,
  distanceSchema,
  scaleSchema,
  rotateSchema,
  blurSchema,
} from './tokens';

export const animationTimingSchema = z.object({
  duration: z.union([durationEnumSchema, z.number().int().min(1).max(300)]),
  delay: z.union([durationEnumSchema, z.number().int().min(0).max(300)]).optional(),
  easing: easeSchema.optional(),
  spring: springPresetSchema.optional(),
}).describe('Animation timing configuration');

export const enterAnimationSchema = z.object({
  preset: enterPresetSchema.optional(),
  timing: animationTimingSchema.optional(),
  stagger: z.number().min(0).max(60).optional(),
}).describe('Enter animation configuration');

export const fadeAnimationSchema = z.object({
  type: z.literal('fade'),
  from: z.number().min(0).max(1).optional(),
  to: z.number().min(0).max(1).optional(),
}).describe('Fade animation');

export const slideAnimationSchema = z.object({
  type: z.literal('slide'),
  direction: z.enum(['up', 'down', 'left', 'right']),
  distance: z.union([distanceSchema, z.number()]).optional(),
}).describe('Slide animation');

export const scaleAnimationSchema = z.object({
  type: z.literal('scale'),
  from: z.union([scaleSchema, z.number()]).optional(),
  to: z.union([scaleSchema, z.number()]).optional(),
}).describe('Scale animation');

export const rotateAnimationSchema = z.object({
  type: z.literal('rotate'),
  degrees: z.union([rotateSchema, z.number()]).optional(),
}).describe('Rotate animation');

export const blurAnimationSchema = z.object({
  type: z.literal('blur'),
  from: z.union([blurSchema, z.number()]).optional(),
  to: z.union([blurSchema, z.number()]).optional(),
}).describe('Blur animation');

export const animationSchema = z.discriminatedUnion('type', [
  fadeAnimationSchema,
  slideAnimationSchema,
  scaleAnimationSchema,
  rotateAnimationSchema,
  blurAnimationSchema,
]).describe('Any animation configuration');

export type AnimationTiming = z.infer<typeof animationTimingSchema>;
export type EnterAnimation = z.infer<typeof enterAnimationSchema>;
export type Animation = z.infer<typeof animationSchema>;
