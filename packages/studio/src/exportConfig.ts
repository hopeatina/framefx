import type { z } from 'zod';

export interface StudioCompositionConfig<T extends z.ZodObject<z.ZodRawShape>> {
  id: string;
  schema: T;
  width?: number;
  height?: number;
  fps?: number;
  durationInFrames?: number;
  defaultProps?: Partial<z.infer<T>>;
}

/**
 * Define a composition config with Zod schema for Remotion Studio.
 * Use this to register compositions that expose visual controls.
 *
 * ```ts
 * export const myConfig = defineComposition({
 *   id: 'LowerThird',
 *   schema: lowerThirdSchema,
 *   width: 1920,
 *   height: 1080,
 *   fps: 30,
 *   durationInFrames: 90,
 *   defaultProps: { name: 'John Doe', title: 'CEO' },
 * });
 * ```
 */
export function defineComposition<T extends z.ZodObject<z.ZodRawShape>>(
  config: StudioCompositionConfig<T>,
): StudioCompositionConfig<T> {
  return config;
}
