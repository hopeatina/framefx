import type { DeepPartial, MotionTokens } from '@framefx/core';

/**
 * Built-in motion presets for common design styles.
 * Each preset provides a `DeepPartial<MotionTokens>` override
 * that can be applied via `MographProvider` or exported as a config.
 */
export const presets = {
  /**
   * Default: standard, balanced motion feel.
   * Matches the core default tokens -- effectively a no-op override.
   */
  default: {} satisfies DeepPartial<MotionTokens>,

  /**
   * Cinematic: slower, more dramatic timing with smooth easing.
   * Suitable for film titles, dramatic reveals, documentary intros.
   */
  cinematic: {
    duration: {
      fast: 15,
      normal: 30,
      slow: 60,
      slower: 90,
      enter: 24,
      exit: 18,
      emphasis: 36,
    },
    spring: {
      gentle: { stiffness: 80, damping: 18, mass: 1.4 },
      snappy: { stiffness: 160, damping: 22, mass: 1 },
      bouncy: { stiffness: 200, damping: 14, mass: 1.2 },
    },
    stagger: {
      tight: 4,
      normal: 8,
      relaxed: 14,
      dramatic: 20,
    },
    scale: {
      subtle: 0.98,
      small: 0.92,
      medium: 0.8,
    },
    fx: {
      blur: {
        subtle: 4,
        soft: 12,
        medium: 24,
        heavy: 48,
      },
    },
  } satisfies DeepPartial<MotionTokens>,

  /**
   * Broadcast: fast, snappy timing for news/sports graphics.
   * Tight staggers, stiff springs, quick entrances.
   */
  broadcast: {
    duration: {
      fast: 5,
      normal: 10,
      slow: 18,
      enter: 8,
      exit: 6,
      emphasis: 12,
    },
    spring: {
      gentle: { stiffness: 200, damping: 20, mass: 0.8 },
      snappy: { stiffness: 350, damping: 24, mass: 0.6 },
      stiff: { stiffness: 450, damping: 35, mass: 0.8 },
    },
    stagger: {
      tight: 1,
      normal: 2,
      relaxed: 4,
      dramatic: 6,
    },
    distance: {
      xs: 4,
      sm: 10,
      md: 20,
      lg: 40,
      xl: 80,
    },
  } satisfies DeepPartial<MotionTokens>,

  /**
   * Playful: bouncy, overshooting springs with lively timing.
   * Suitable for children's content, casual apps, fun brands.
   */
  playful: {
    duration: {
      fast: 10,
      normal: 18,
      slow: 30,
      enter: 18,
      exit: 12,
      emphasis: 24,
    },
    spring: {
      gentle: { stiffness: 180, damping: 8, mass: 1 },
      snappy: { stiffness: 300, damping: 10, mass: 0.7 },
      bouncy: { stiffness: 350, damping: 6, mass: 0.8 },
      pop: { stiffness: 420, damping: 8, mass: 0.5 },
      wobbly: { stiffness: 200, damping: 5, mass: 1.3 },
    },
    stagger: {
      tight: 3,
      normal: 5,
      relaxed: 10,
      dramatic: 15,
    },
    scale: {
      pop: 1.12,
      grow: 1.35,
    },
  } satisfies DeepPartial<MotionTokens>,

  /**
   * Minimal: subtle, restrained motion for understated design.
   * Small distances, gentle springs, minimal overshoot.
   */
  minimal: {
    duration: {
      fast: 6,
      normal: 12,
      slow: 20,
      enter: 10,
      exit: 8,
      emphasis: 14,
    },
    spring: {
      gentle: { stiffness: 150, damping: 22, mass: 1 },
      snappy: { stiffness: 220, damping: 25, mass: 0.9 },
      bouncy: { stiffness: 250, damping: 18, mass: 1 },
    },
    stagger: {
      tight: 2,
      normal: 3,
      relaxed: 5,
      dramatic: 8,
    },
    distance: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 32,
      xl: 64,
    },
    scale: {
      subtle: 0.98,
      small: 0.92,
      medium: 0.85,
      pop: 1.02,
      grow: 1.08,
    },
    fx: {
      blur: {
        subtle: 1,
        soft: 4,
        medium: 8,
        heavy: 16,
      },
    },
  } satisfies DeepPartial<MotionTokens>,
} as const;

/** Available preset names */
export type PresetName = keyof typeof presets;

/** Array of all available preset names */
export const presetNames: PresetName[] = Object.keys(presets) as PresetName[];

/**
 * Retrieve a preset's token overrides by name.
 *
 * @param name - The preset to retrieve
 * @returns A `DeepPartial<MotionTokens>` override object
 *
 * @example
 * ```tsx
 * import { MographProvider } from '@framefx/core';
 * import { getPreset } from '@framefx/studio';
 *
 * export const MyComp: React.FC = () => (
 *   <MographProvider tokens={getPreset('cinematic')}>
 *     {children}
 *   </MographProvider>
 * );
 * ```
 */
export function getPreset(name: PresetName): DeepPartial<MotionTokens> {
  return presets[name];
}
