import type {
  PrimitiveDefinition,
  Primitive,
  AnimationFn,
  AnimationRef,
  Phase,
  PhaseAnimationMap,
  PhaseTimingMap,
} from './types';
import { resolveAnimation } from './library';

/**
 * Resolve an AnimationRef to an AnimationFn.
 * Throws if a string name is not found in the library.
 */
function resolveRef(ref: AnimationRef): AnimationFn {
  if (typeof ref === 'function') return ref;
  const entry = resolveAnimation(ref);
  if (!entry) {
    throw new Error(`Unknown animation: "${ref}". Register it in the library first.`);
  }
  return entry.fn;
}

/**
 * Resolve a phase-animation map from refs to concrete functions.
 */
function resolvePhases(
  phases: PhaseAnimationMap | undefined,
): Partial<Record<Phase, AnimationFn>> {
  if (!phases) return {};

  const resolved: Partial<Record<Phase, AnimationFn>> = {};
  for (const [phase, ref] of Object.entries(phases)) {
    if (ref !== undefined) {
      resolved[phase as Phase] = resolveRef(ref);
    }
  }
  return resolved;
}

/**
 * Create a Primitive from a definition.
 * Resolves string animation names from the library, validates structure.
 */
export function createPrimitive(definition: PrimitiveDefinition): Primitive {
  return {
    name: definition.name,
    defaults: definition.defaults ?? {},
    phases: resolvePhases(definition.phases),
    phaseTiming: definition.phaseTiming ?? {},
    mergeStrategy: definition.mergeStrategy,
  };
}

/**
 * Extend an existing Primitive with overrides.
 * Creates a new Primitive that inherits from the base.
 */
export function extendPrimitive(
  base: Primitive,
  overrides: Partial<PrimitiveDefinition>,
): Primitive {
  const newPhases = overrides.phases
    ? resolvePhases(overrides.phases)
    : {};

  return {
    name: overrides.name ?? base.name,
    defaults: { ...base.defaults, ...overrides.defaults },
    phases: { ...base.phases, ...newPhases },
    phaseTiming: {
      ...base.phaseTiming,
      ...(overrides.phaseTiming ?? {}),
    } as PhaseTimingMap,
    mergeStrategy: overrides.mergeStrategy ?? base.mergeStrategy,
  };
}
