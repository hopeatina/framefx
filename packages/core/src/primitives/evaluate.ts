import type {
  AnimationFn,
  AnimationRef,
  AnimationValues,
  Phase,
  PhaseTiming,
  Primitive,
  MergeStrategy,
  MotionTokens,
} from './types';
import { computePhaseProgress, resolvePhaseTiming } from './phases';
import { mergeAll } from './merge';
import { resolveAnimation } from './library';
import { defaultTokens } from '../tokens/defaults';

/**
 * Resolve an AnimationRef (string name or function) to an AnimationFn.
 */
function resolveRef(ref: AnimationRef): AnimationFn {
  if (typeof ref === 'function') return ref;
  const entry = resolveAnimation(ref);
  if (!entry) {
    throw new Error(`Unknown animation: "${ref}". Check the animation library.`);
  }
  return entry.fn;
}

/**
 * Evaluate a single animation function at a specific phase and frame.
 *
 * @returns The computed AnimationValues for this frame
 */
export function evaluate(
  animation: AnimationRef,
  phase: Phase,
  frame: number,
  startFrame: number,
  timing?: PhaseTiming,
  tokens: MotionTokens = defaultTokens,
): AnimationValues {
  const fn = resolveRef(animation);
  const resolved = resolvePhaseTiming(timing, phase, tokens);
  const progress = computePhaseProgress(phase, frame, startFrame, resolved);
  return fn(progress);
}

/**
 * Evaluate multiple animations and merge their results.
 */
export function evaluateAndMerge(
  animations: AnimationRef[],
  phase: Phase,
  frame: number,
  startFrame: number,
  timing?: PhaseTiming,
  tokens: MotionTokens = defaultTokens,
  strategy?: MergeStrategy,
): AnimationValues {
  const values = animations.map((anim) =>
    evaluate(anim, phase, frame, startFrame, timing, tokens),
  );
  return mergeAll(values, strategy);
}

/**
 * Evaluate a full Primitive at a specific phase and frame.
 * Uses the primitive's configured animation for the given phase,
 * with optional timing overrides.
 */
export function evaluatePrimitive(
  primitive: Primitive,
  phase: Phase,
  frame: number,
  startFrame: number,
  timingOverride?: PhaseTiming,
  tokens: MotionTokens = defaultTokens,
): AnimationValues {
  const animFn = primitive.phases[phase];
  if (!animFn) return {};

  const timing = timingOverride ?? primitive.phaseTiming[phase];
  const resolved = resolvePhaseTiming(timing, phase, tokens);
  const progress = computePhaseProgress(phase, frame, startFrame, resolved);
  return animFn(progress);
}
