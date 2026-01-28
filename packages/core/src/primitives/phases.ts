import type {
  Phase,
  PhaseTiming,
  ResolvedTiming,
  EasingSpec,
  CubicBezier,
  SpringConfig,
  MotionTokens,
} from './types';
import { resolveDuration, resolveEase, bezierToEasing } from '../tokens/resolve';
import { defaultTokens } from '../tokens/defaults';

/**
 * Convert a spring config to an easing function approximation.
 * Uses critically-damped spring response curve.
 */
function springToEasing(config: SpringConfig): (t: number) => number {
  const { stiffness, damping, mass } = config;
  const omega = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));

  return (t: number): number => {
    if (t === 0) return 0;
    if (t >= 1) return 1;

    if (zeta < 1) {
      // Underdamped
      const omegaD = omega * Math.sqrt(1 - zeta * zeta);
      return 1 - Math.exp(-zeta * omega * t) *
        (Math.cos(omegaD * t) + (zeta * omega / omegaD) * Math.sin(omegaD * t));
    } else if (zeta === 1) {
      // Critically damped
      return 1 - (1 + omega * t) * Math.exp(-omega * t);
    } else {
      // Overdamped
      const s1 = -omega * (zeta + Math.sqrt(zeta * zeta - 1));
      const s2 = -omega * (zeta - Math.sqrt(zeta * zeta - 1));
      return 1 - (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1);
    }
  };
}

/**
 * Resolve an easing specification to a concrete function.
 */
export function resolveEasingSpec(
  spec: EasingSpec | undefined,
  tokens: MotionTokens = defaultTokens,
): (t: number) => number {
  if (spec === undefined) {
    return bezierToEasing(tokens.ease.easeOut);
  }
  if (typeof spec === 'function') {
    return spec;
  }
  if (typeof spec === 'string') {
    const bezier = resolveEase(spec, tokens);
    return bezierToEasing(bezier);
  }
  if (Array.isArray(spec)) {
    return bezierToEasing(spec as CubicBezier);
  }
  // SpringConfig
  return springToEasing(spec);
}

/**
 * Resolve PhaseTiming to concrete numeric values.
 */
export function resolvePhaseTiming(
  timing: PhaseTiming | undefined,
  phase: Phase,
  tokens: MotionTokens = defaultTokens,
): ResolvedTiming {
  const t = timing ?? {};

  const fallbackDuration: 'enter' | 'exit' | 'normal' | 'emphasis' | 'shift' =
    phase === 'in' ? 'enter' :
    phase === 'out' ? 'exit' :
    phase === 'accent' ? 'emphasis' :
    phase === 'shift' ? 'shift' :
    'normal';

  return {
    delay: resolveDuration(t.delay, tokens, 'instant') ?? 0,
    duration: resolveDuration(t.duration, tokens, fallbackDuration),
    easing: resolveEasingSpec(t.easing, tokens),
    iterations: t.iterations ?? (phase === 'loop' ? Infinity : 1),
    alternate: t.alternate ?? (phase === 'loop'),
    hold: t.hold ?? 0,
  };
}

/**
 * Compute the progress value (0-1) for a given phase at a given frame.
 *
 * @param phase - The animation phase
 * @param frame - Current frame
 * @param startFrame - Frame when the animation started
 * @param timing - Resolved timing configuration
 * @returns Progress value 0-1 (eased)
 */
export function computePhaseProgress(
  phase: Phase,
  frame: number,
  startFrame: number,
  timing: ResolvedTiming,
): number {
  const { delay, duration, easing, iterations, alternate, hold } = timing;

  const elapsed = frame - startFrame - delay;

  // Before delay: not started
  if (elapsed < 0) return 0;

  // Guard against zero duration
  if (duration <= 0) return 1;

  switch (phase) {
    case 'in':
    case 'out':
    case 'shift': {
      // One-shot: 0→1, stays at 1
      const rawProgress = Math.min(elapsed / duration, 1);
      return easing(rawProgress);
    }

    case 'loop': {
      // Repeating: cycle through 0→1 (or 0→1→0 if alternate)
      const totalIterationDuration = duration;
      const totalDuration = iterations === Infinity
        ? Infinity
        : totalIterationDuration * iterations;

      if (iterations !== Infinity && elapsed >= totalDuration) {
        // Finished all iterations
        return alternate ? 0 : easing(1);
      }

      const iterationProgress = (elapsed % totalIterationDuration) / totalIterationDuration;
      const iterationIndex = Math.floor(elapsed / totalIterationDuration);

      let progress = iterationProgress;
      if (alternate && iterationIndex % 2 === 1) {
        progress = 1 - progress;
      }

      return easing(progress);
    }

    case 'accent': {
      // One-shot: 0→peak→0 with optional hold at peak
      const halfDuration = duration / 2;
      const totalDuration = duration + hold;

      if (elapsed >= totalDuration) {
        return 0; // Return to rest
      }

      if (elapsed <= halfDuration) {
        // Rising: 0→1
        const rawProgress = elapsed / halfDuration;
        return easing(rawProgress);
      }

      if (hold > 0 && elapsed <= halfDuration + hold) {
        // Holding at peak
        return easing(1);
      }

      // Falling: 1→0
      const fallElapsed = elapsed - halfDuration - hold;
      const fallDuration = halfDuration;
      const rawProgress = 1 - Math.min(fallElapsed / fallDuration, 1);
      return easing(rawProgress);
    }

    default:
      return 0;
  }
}
