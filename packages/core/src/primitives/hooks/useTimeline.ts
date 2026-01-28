import { useCurrentFrame } from 'remotion';
import { useTokens } from '../../context/MographProvider';
import type {
  UseTimelineOptions,
  TimelineHookResult,
  AnimationValues,
  AnimationRef,
  AnimationFn,
  Phase,
} from '../types';
import { computePhaseProgress, resolvePhaseTiming } from '../phases';
import { applyValues } from '../apply';
import { mergeAll } from '../merge';
import { resolveAnimation } from '../library';
import { resolveDuration } from '../../tokens/resolve';

function resolveRef(ref: AnimationRef): AnimationFn {
  if (typeof ref === 'function') return ref;
  const entry = resolveAnimation(ref);
  if (!entry) {
    throw new Error(`Unknown animation: "${ref}"`);
  }
  return entry.fn;
}

/**
 * Multi-phase timeline orchestration.
 * Each entry specifies a phase, animation, timing, and start frame.
 *
 * @example
 * ```tsx
 * const { style, activePhase } = useTimeline({
 *   entries: [
 *     { at: 0,   phase: 'in',     animation: 'materialise', timing: { duration: 'normal' } },
 *     { at: 30,  phase: 'accent', animation: 'pop',         timing: { duration: 'fast' } },
 *     { at: 45,  phase: 'loop',   animation: 'breathe',     timing: { duration: 'slow', iterations: 5 } },
 *     { at: 150, phase: 'out',    animation: 'dissolve',    timing: { duration: 'normal' } },
 *   ],
 * });
 * ```
 */
export function useTimeline(options: UseTimelineOptions): TimelineHookResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const { entries, mergeStrategy } = options;

  const allValues: AnimationValues[] = [];
  let activePhase: Phase | null = null;
  let totalDuration = 0;

  for (const entry of entries) {
    const { at, phase, animation, timing } = entry;
    const animFn = resolveRef(animation);
    const resolved = resolvePhaseTiming(timing, phase, tokens);
    const progress = computePhaseProgress(phase, frame, at, resolved);

    // Only compute values if this entry is in effect
    if (progress > 0 || frame >= at) {
      const values = animFn(progress);
      allValues.push(values);

      if (progress > 0 && progress < 1) {
        activePhase = phase;
      }
    }

    // Track total duration
    const entryDuration = resolveDuration(timing?.duration, tokens, 'normal');
    const entryDelay = resolveDuration(timing?.delay, tokens, 'instant') ?? 0;
    const entryEnd = at + entryDelay + entryDuration;
    if (entryEnd > totalDuration) {
      totalDuration = entryEnd;
    }
  }

  const values = mergeAll(allValues, mergeStrategy);
  const style = applyValues(values);

  return {
    values,
    style,
    activePhase,
    totalDuration,
  };
}
