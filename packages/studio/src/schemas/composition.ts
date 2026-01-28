import { z } from 'zod';

export const resolutionSchema = z.object({
  width: z.number().int().min(1).max(7680),
  height: z.number().int().min(1).max(4320),
}).describe('Video resolution');

export const resolutionPresets = {
  '720p': { width: 1280, height: 720 },
  '1080p': { width: 1920, height: 1080 },
  '4k': { width: 3840, height: 2160 },
  'square': { width: 1080, height: 1080 },
  'portrait': { width: 1080, height: 1920 },
  'reel': { width: 1080, height: 1920 },
} as const;

export const fpsSchema = z.number().int().min(1).max(120).describe('Frames per second');

export const compositionSchema = z.object({
  id: z.string().min(1).max(128),
  name: z.string().min(1).max(256).optional(),
  resolution: resolutionSchema,
  fps: fpsSchema,
  durationInFrames: z.number().int().min(1).max(216000), // max ~1hr at 60fps
  backgroundColor: z.string().optional(),
}).describe('Remotion composition configuration');

export const projectSchema = z.object({
  name: z.string().min(1).max(128),
  version: z.string().optional(),
  compositions: z.array(compositionSchema).min(1),
}).describe('Framefx project configuration');

export type Resolution = z.infer<typeof resolutionSchema>;
export type Composition = z.infer<typeof compositionSchema>;
export type Project = z.infer<typeof projectSchema>;
