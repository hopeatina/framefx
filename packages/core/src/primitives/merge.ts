import type { AnimationValues, MergeOp, MergeStrategy } from './types';

/** Rest-state identity values — the "no animation" state */
export const IDENTITY_VALUES: Required<
  Pick<
    AnimationValues,
    | 'x' | 'y' | 'z'
    | 'scaleX' | 'scaleY'
    | 'rotate' | 'rotateX' | 'rotateY'
    | 'skewX' | 'skewY'
    | 'originX' | 'originY'
    | 'opacity'
    | 'blur'
    | 'brightness' | 'contrast' | 'saturate'
    | 'hueRotate' | 'grayscale' | 'sepia' | 'invert'
    | 'glowRadius' | 'glowIntensity'
    | 'strokeDashoffset' | 'strokeWidth'
    | 'cameraX' | 'cameraY' | 'cameraZoom' | 'cameraRotate'
  >
> = {
  x: 0,
  y: 0,
  z: 0,
  scaleX: 1,
  scaleY: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
  skewY: 0,
  originX: 0.5,
  originY: 0.5,
  opacity: 1,
  blur: 0,
  brightness: 1,
  contrast: 1,
  saturate: 1,
  hueRotate: 0,
  grayscale: 0,
  sepia: 0,
  invert: 0,
  glowRadius: 0,
  glowIntensity: 0,
  strokeDashoffset: 0,
  strokeWidth: 0,
  cameraX: 0,
  cameraY: 0,
  cameraZoom: 1,
  cameraRotate: 0,
};

/** Default merge strategy per property */
export const DEFAULT_MERGE_STRATEGY: MergeStrategy = {
  // Additive spatial
  x: 'add',
  y: 'add',
  z: 'add',
  rotate: 'add',
  rotateX: 'add',
  rotateY: 'add',
  skewX: 'add',
  skewY: 'add',

  // Multiplicative
  opacity: 'multiply',
  scaleX: 'multiply',
  scaleY: 'multiply',
  brightness: 'multiply',
  contrast: 'multiply',
  saturate: 'multiply',

  // Additive filters
  blur: 'add',
  hueRotate: 'add',
  grayscale: 'add',
  sepia: 'add',
  invert: 'add',

  // Last-wins for non-numeric
  clipPath: 'last',
  color: 'last',
  backgroundColor: 'last',
  borderColor: 'last',
  glowColor: 'last',
  stroke: 'last',
  fill: 'last',

  // Max for glow
  glowRadius: 'max',
  glowIntensity: 'max',

  // Camera: additive position, multiplicative zoom
  cameraX: 'add',
  cameraY: 'add',
  cameraZoom: 'multiply',
  cameraRotate: 'add',
};

function applyOp(op: MergeOp, a: number, b: number): number {
  switch (op) {
    case 'add':
      return a + b;
    case 'multiply':
      return a * b;
    case 'max':
      return Math.max(a, b);
    case 'min':
      return Math.min(a, b);
    case 'last':
      return b;
  }
}

function getOp(
  key: keyof AnimationValues,
  strategy: MergeStrategy,
): MergeOp {
  return strategy[key] ?? DEFAULT_MERGE_STRATEGY[key] ?? 'last';
}

/**
 * Merge two AnimationValues objects using the specified merge strategy.
 * Undefined values in either input are treated as identity/passthrough.
 */
export function mergeValues(
  a: AnimationValues,
  b: AnimationValues,
  strategy: MergeStrategy = DEFAULT_MERGE_STRATEGY,
): AnimationValues {
  const result: AnimationValues = { ...a };

  for (const key of Object.keys(b) as Array<keyof AnimationValues>) {
    if (key === 'custom') {
      result.custom = { ...a.custom, ...b.custom };
      continue;
    }

    const bVal = b[key];
    if (bVal === undefined) continue;

    const aVal = a[key];
    if (aVal === undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (result as any)[key] = bVal;
      continue;
    }

    const op = getOp(key, strategy);

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (result as any)[key] = applyOp(op, aVal, bVal);
    } else if (op === 'last') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (result as any)[key] = bVal;
    }
  }

  return result;
}

/**
 * Merge an array of AnimationValues into a single result.
 */
export function mergeAll(
  values: AnimationValues[],
  strategy: MergeStrategy = DEFAULT_MERGE_STRATEGY,
): AnimationValues {
  if (values.length === 0) return {};
  return values.reduce((acc, v) => mergeValues(acc, v, strategy));
}
