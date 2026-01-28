import { useCurrentFrame } from 'remotion';
import { useTokens } from '../../context/MographProvider';
import type {
  UseSpatialOptions,
  SpatialHookResult,
  AnimationValues,
  AnimationFn,
  AnimationRef,
} from '../types';
import { computePhaseProgress, resolvePhaseTiming } from '../phases';
import { applyValues } from '../apply';
import { resolveAnimation } from '../library';

function resolveRef(ref: AnimationRef): AnimationFn {
  if (typeof ref === 'function') return ref;
  const entry = resolveAnimation(ref);
  if (!entry) {
    throw new Error(`Unknown animation: "${ref}"`);
  }
  return entry.fn;
}

/**
 * Per-element spatial animation with pattern-based timing.
 *
 * @example
 * ```tsx
 * const { getStyle } = useSpatial({
 *   animation: 'popIn',
 *   pattern: ripple(0.5, 0.5),
 *   elements: gridElements(4, 4),
 *   phase: 'in',
 *   timing: { duration: 'slow' },
 * });
 * return items.map((item, i) => <div key={i} style={getStyle(i)}>{item}</div>);
 * ```
 */
export function useSpatial(options: UseSpatialOptions): SpatialHookResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const { animation, pattern, elements, phase, timing } = options;

  const animFn = resolveRef(animation);
  const resolved = resolvePhaseTiming(timing, phase, tokens);
  const totalProgress = computePhaseProgress(phase, frame, 0, resolved);

  const total = elements.length;

  function getProgress(index: number): number {
    const element = elements[index];
    if (!element) return 0;
    return pattern(totalProgress, element, total);
  }

  function getValues(index: number): AnimationValues {
    const elementProgress = getProgress(index);
    return animFn(elementProgress);
  }

  function getStyle(index: number): React.CSSProperties {
    return applyValues(getValues(index));
  }

  return {
    getValues,
    getStyle,
    getProgress,
    count: total,
  };
}
