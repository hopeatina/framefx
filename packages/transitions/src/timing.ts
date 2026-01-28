import { interpolate, Easing } from 'remotion';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TimingOptions {
  /** Duration override in frames. */
  durationInFrames?: number;
}

export interface TransitionTiming {
  /** Returns the duration of the transition in frames. */
  getDurationInFrames: (opts: { fps: number }) => number;
  /**
   * Returns the eased progress for a given frame within the transition.
   * @param frame - current frame within the transition (0-based)
   * @param durationInFrames - total transition duration in frames
   * @returns progress value between 0 and 1
   */
  getProgress: (frame: number, durationInFrames: number) => number;
}

// ---------------------------------------------------------------------------
// smooth – ease-in-out timing
// ---------------------------------------------------------------------------

export interface SmoothOptions extends TimingOptions {}

/**
 * Smooth ease-in-out timing. Natural and balanced.
 * Default duration: 15 frames (~0.5s at 30fps).
 */
export function smooth(opts?: SmoothOptions): TransitionTiming {
  const baseDuration = opts?.durationInFrames ?? 15;

  return {
    getDurationInFrames: () => baseDuration,
    getProgress: (frame: number, durationInFrames: number) => {
      return interpolate(frame, [0, durationInFrames - 1], [0, 1], {
        easing: Easing.inOut(Easing.ease),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    },
  };
}

// ---------------------------------------------------------------------------
// snappy – fast expo-out timing
// ---------------------------------------------------------------------------

export interface SnappyOptions extends TimingOptions {}

/**
 * Snappy exponential-out timing. Quick and punchy.
 * Default duration: 8 frames (~0.27s at 30fps).
 */
export function snappy(opts?: SnappyOptions): TransitionTiming {
  const baseDuration = opts?.durationInFrames ?? 8;

  return {
    getDurationInFrames: () => baseDuration,
    getProgress: (frame: number, durationInFrames: number) => {
      return interpolate(frame, [0, durationInFrames - 1], [0, 1], {
        easing: Easing.out(Easing.exp),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    },
  };
}

// ---------------------------------------------------------------------------
// dramatic – slow dramatic timing
// ---------------------------------------------------------------------------

export interface DramaticOptions extends TimingOptions {}

/**
 * Dramatic slow timing with a cubic ease. Deliberate and cinematic.
 * Default duration: 30 frames (~1s at 30fps).
 */
export function dramatic(opts?: DramaticOptions): TransitionTiming {
  const baseDuration = opts?.durationInFrames ?? 30;

  return {
    getDurationInFrames: () => baseDuration,
    getProgress: (frame: number, durationInFrames: number) => {
      return interpolate(frame, [0, durationInFrames - 1], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    },
  };
}

// ---------------------------------------------------------------------------
// springy – spring-based timing
// ---------------------------------------------------------------------------

export interface SpringyOptions extends TimingOptions {
  /** Overshoot amount (0 = no overshoot, 1 = default spring overshoot). Default: 0.6 */
  overshoot?: number;
}

/**
 * Spring-based timing with configurable overshoot. Bouncy and lively.
 * Default duration: 20 frames (~0.67s at 30fps).
 *
 * Uses a damped spring approximation via a custom bezier curve with
 * back-easing that overshoots the target.
 */
export function springy(opts?: SpringyOptions): TransitionTiming {
  const baseDuration = opts?.durationInFrames ?? 20;
  const overshoot = opts?.overshoot ?? 0.6;

  // Custom back-easing that overshoots. The overshoot amount scales the
  // extra travel beyond 1.0 before settling back.
  const backEasing = (t: number): number => {
    const s = overshoot * 2.5; // overshoot magnitude
    const t1 = t - 1;
    return t1 * t1 * ((s + 1) * t1 + s) + 1;
  };

  return {
    getDurationInFrames: () => baseDuration,
    getProgress: (frame: number, durationInFrames: number) => {
      return interpolate(frame, [0, durationInFrames - 1], [0, 1], {
        easing: backEasing,
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    },
  };
}
