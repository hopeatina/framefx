import { useCurrentFrame } from 'remotion';
import { useTokens } from '../../context/MographProvider';
import type { UsePrimitiveOptions, AnimationHookResult, AnimationValues } from '../types';
import { evaluatePrimitive } from '../evaluate';
import { computePhaseProgress, resolvePhaseTiming } from '../phases';
import { applyValues } from '../apply';

/**
 * Evaluate a Primitive at the current frame for a given phase.
 *
 * @example
 * ```tsx
 * const card = createPrimitive({ name: 'card', phases: { in: 'materialise' } });
 * const { style } = usePrimitive({ primitive: card, phase: 'in' });
 * return <div style={style}>Hello</div>;
 * ```
 */
export function usePrimitive(options: UsePrimitiveOptions): AnimationHookResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const { primitive, phase, startFrame = 0, timing } = options;

  const values: AnimationValues = evaluatePrimitive(
    primitive,
    phase,
    frame,
    startFrame,
    timing,
    tokens,
  );

  const style = applyValues(values);

  const effectiveTiming = timing ?? primitive.phaseTiming[phase];
  const resolved = resolvePhaseTiming(effectiveTiming, phase, tokens);
  const progress = computePhaseProgress(phase, frame, startFrame, resolved);
  const active = progress > 0 && progress < 1;

  return { values, style, progress, active };
}
