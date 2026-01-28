import { z } from 'zod';

export const colorSchema = z.string().regex(
  /^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s,./%]+\)|hsla?\([\d\s,./%]+\)|[a-zA-Z]+)$/,
  'Must be a valid CSS color (hex, rgb, rgba, hsl, hsla, or named)',
).describe('CSS color value');

export const fontSchema = z.object({
  family: z.string(),
  weight: z.union([z.number().min(100).max(900), z.string()]).optional(),
  style: z.enum(['normal', 'italic', 'oblique']).optional(),
}).describe('Font configuration');

export const paletteSchema = z.object({
  primary: colorSchema,
  secondary: colorSchema.optional(),
  accent: colorSchema.optional(),
  background: colorSchema,
  foreground: colorSchema,
  muted: colorSchema.optional(),
  error: colorSchema.optional(),
  success: colorSchema.optional(),
}).describe('Color palette');

export const typographySchema = z.object({
  heading: fontSchema,
  body: fontSchema,
  mono: fontSchema.optional(),
  caption: fontSchema.optional(),
}).describe('Typography scale');

export const themeSchema = z.object({
  name: z.string().min(1).max(64),
  palette: paletteSchema,
  typography: typographySchema,
  borderRadius: z.number().min(0).max(32).optional(),
  spacing: z.number().min(0).max(64).optional(),
}).describe('Complete theme configuration');

export type Theme = z.infer<typeof themeSchema>;
export type Palette = z.infer<typeof paletteSchema>;
export type Typography = z.infer<typeof typographySchema>;
export type Font = z.infer<typeof fontSchema>;
