import { z } from 'zod';

export const durationSchema = z.enum([
  'instant', 'fast', 'normal', 'slow', 'slower', 'slowest',
  'enter', 'exit', 'emphasis', 'shift', 'morph',
]).describe('Animation duration');

export const easeSchema = z.enum([
  'linear', 'easeIn', 'easeOut', 'easeInOut',
  'sharp', 'smooth', 'snappy', 'playful', 'dramatic',
  'enter', 'exit', 'emphasis', 'brand',
]).describe('Easing curve');

export const springPresetSchema = z.enum([
  'gentle', 'snappy', 'bouncy', 'stiff', 'wobbly', 'pop', 'settle',
]).describe('Spring preset');

export const staggerTokenSchema = z.enum([
  'tight', 'normal', 'relaxed', 'dramatic',
]).describe('Stagger token');

export const distanceSchema = z.enum([
  'xs', 'sm', 'md', 'lg', 'xl',
  'quarter', 'half', 'full', 'overflow',
]).describe('Distance token');

export const scaleSchema = z.enum([
  'subtle', 'small', 'medium', 'large', 'zero', 'pop', 'grow',
]).describe('Scale token');

export const rotateSchema = z.enum([
  'subtle', 'small', 'medium', 'quarter', 'half', 'full',
]).describe('Rotation token');

export const blurSchema = z.enum([
  'subtle', 'soft', 'medium', 'heavy',
]).describe('Blur token');

export const enterPresetSchema = z.enum([
  'fade', 'fade-up', 'fade-down', 'fade-left', 'fade-right',
  'slide-up', 'slide-down', 'slide-left', 'slide-right',
  'scale', 'scale-fade', 'blur', 'blur-fade',
]).describe('Enter animation preset');

// ─── Object / Config Token Schemas ───

export const cubicBezierSchema = z.tuple([
  z.number().min(0).max(1),
  z.number().min(-2).max(2),
  z.number().min(0).max(1),
  z.number().min(-2).max(2),
]);

export const springSchema = z.object({
  stiffness: z.number().min(50).max(500),
  damping: z.number().min(1).max(50),
  mass: z.number().min(0.1).max(5),
});

export const staggerSchema = z.object({
  tight: z.number().min(1).max(10),
  normal: z.number().min(2).max(20),
  relaxed: z.number().min(4).max(30),
  dramatic: z.number().min(6).max(40),
});
