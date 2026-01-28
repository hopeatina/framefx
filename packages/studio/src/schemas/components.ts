import { z } from 'zod';
import { durationSchema, easeSchema, distanceSchema } from './tokens';

export const fadePropsSchema = z.object({
  from: z.number().min(0).max(1).optional(),
  to: z.number().min(0).max(1).optional(),
  duration: durationSchema.optional(),
  delay: z.number().min(0).optional(),
  ease: easeSchema.optional(),
}).describe('Fade animation props');

export const slidePropsSchema = z.object({
  direction: z.enum(['up', 'down', 'left', 'right']).optional(),
  distance: distanceSchema.optional(),
  duration: durationSchema.optional(),
  delay: z.number().min(0).optional(),
  ease: easeSchema.optional(),
}).describe('Slide animation props');

export const lowerThirdSchema = z.object({
  name: z.string().describe('Name / primary text'),
  title: z.string().optional().describe('Title / secondary text'),
  accentColor: z.string().optional().describe('Accent bar color'),
  textColor: z.string().optional().describe('Text color'),
  backgroundColor: z.string().optional().describe('Background color'),
  position: z.enum(['left', 'center', 'right']).optional().describe('Horizontal position'),
  delay: z.number().min(0).optional(),
}).describe('Lower third overlay');

export const titleCardSchema = z.object({
  title: z.string().describe('Main title'),
  subtitle: z.string().optional().describe('Subtitle text'),
  backgroundColor: z.string().optional(),
  textColor: z.string().optional(),
  accentColor: z.string().optional(),
  delay: z.number().min(0).optional(),
}).describe('Title card composition');
