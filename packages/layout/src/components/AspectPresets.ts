/**
 * Constants and utilities for common video aspect ratios.
 */

export const aspectPresets = {
  '16:9': { width: 1920, height: 1080 },
  '9:16': { width: 1080, height: 1920 },
  '1:1': { width: 1080, height: 1080 },
  '4:3': { width: 1440, height: 1080 },
  '4:5': { width: 1080, height: 1350 },
  '21:9': { width: 2560, height: 1080 },
} as const;

export type AspectPreset = keyof typeof aspectPresets;

/** Returns the default pixel dimensions for a named aspect preset. */
export function getAspectDimensions(
  preset: AspectPreset,
): { width: number; height: number } {
  return { ...aspectPresets[preset] };
}

/**
 * Detects the closest matching aspect preset for the given dimensions.
 * Uses a small epsilon tolerance for floating-point comparison.
 * Returns `null` if no preset matches.
 */
export function detectAspectPreset(
  width: number,
  height: number,
): AspectPreset | null {
  const ratio = width / height;
  const epsilon = 0.01;

  for (const [name, dims] of Object.entries(aspectPresets)) {
    const presetRatio = dims.width / dims.height;
    if (Math.abs(ratio - presetRatio) < epsilon) {
      return name as AspectPreset;
    }
  }

  return null;
}

/** Returns `true` when width is less than height. */
export function isPortrait(width: number, height: number): boolean {
  return width < height;
}

/** Returns `true` when width is greater than height. */
export function isLandscape(width: number, height: number): boolean {
  return width > height;
}

/** Returns `true` when width equals height (within a 1 px tolerance). */
export function isSquare(width: number, height: number): boolean {
  return Math.abs(width - height) <= 1;
}
