import { useCurrentFrame } from 'remotion';
import { useTokens } from '../../context/MographProvider';
import type { UsePhaseOptions, AnimationHookResult, AnimationValues } from '../types';
import { evaluateAndMerge } from '../evaluate';
import { computePhaseProgress, resolvePhaseTiming } from '../phases';
import { applyValues } from '../apply';

/**
 * Run one or more animations through a phase at the current frame.
 * No primitive needed — just animations + a phase.
 *
 * @example
 * ```tsx
 * const { style } = usePhase({
 *   animations: ['fadeIn', slideUp(40)],
 *   phase: 'in',
 *   timing: { duration: 'normal', easing: 'smooth' },
 * });
 * return <div style={style}>Hello</div>;
 * ```
 */
export function usePhase(options: UsePhaseOptions): AnimationHookResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const {
    animations,
    phase,
    startFrame = 0,
    timing,
    mergeStrategy,
  } = options;

  const values: AnimationValues = evaluateAndMerge(
    animations,
    phase,
    frame,
    startFrame,
    timing,
    tokens,
    mergeStrategy,
  );

  const style = applyValues(values);

  const resolved = resolvePhaseTiming(timing, phase, tokens);
  const progress = computePhaseProgress(phase, frame, startFrame, resolved);
  const active = progress > 0 && progress < 1;

  return { values, style, progress, active };
}
