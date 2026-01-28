import { z } from 'zod';
import { durationSchema, easeSchema, enterPresetSchema } from './tokens';

export const motionOptionsSchema = z.object({
  duration: durationSchema.optional(),
  delay: z.number().min(0).optional().describe('Delay in frames'),
  ease: easeSchema.optional(),
  from: z.number().optional(),
  to: z.number().optional(),
}).describe('Motion animation options');

export const motionPropsSchema = z.object({
  enter: enterPresetSchema.optional().describe('Enter animation preset'),
  duration: durationSchema.optional(),
  delay: z.number().min(0).optional(),
  ease: easeSchema.optional(),
  stagger: z.number().min(0).optional().describe('Stagger delay between children'),
  fill: z.boolean().optional().describe('Use AbsoluteFill wrapper'),
}).describe('Motion component props');
