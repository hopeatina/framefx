import type { FrameFXConfig } from './tokens/types';

/**
 * Define a FrameFX configuration.
 * Used in `framefx.config.ts` at the project root.
 *
 * ```ts
 * import { defineConfig } from '@framefx/core';
 *
 * export default defineConfig({
 *   tokens: {
 *     duration: { enter: 12, exit: 8 },
 *     ease: { brand: [0.2, 0.8, 0.2, 1] },
 *   },
 * });
 * ```
 */
export function defineConfig(config: FrameFXConfig): FrameFXConfig {
  return config;
}
