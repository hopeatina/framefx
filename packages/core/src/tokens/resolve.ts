import type {
  CubicBezier,
  DurationToken,
  EaseToken,
  DistanceToken,
  ScaleToken,
  RotateToken,
  BlurToken,
  SpringToken,
  SpringConfig,
  StaggerToken,
  MotionTokens,
} from './types';

/**
 * Resolve a duration value — either a token name or raw frame count.
 */
export function resolveDuration(
  value: DurationToken | number | undefined,
  tokens: MotionTokens,
  fallback: DurationToken = 'normal',
): number {
  if (value === undefined) return tokens.duration[fallback];
  if (typeof value === 'number') return value;
  return tokens.duration[value];
}

/**
 * Resolve an easing value — either a token name or cubic-bezier tuple.
 */
export function resolveEase(
  value: EaseToken | CubicBezier | undefined,
  tokens: MotionTokens,
  fallback: EaseToken = 'easeOut',
): CubicBezier {
  if (value === undefined) return tokens.ease[fallback];
  if (Array.isArray(value)) return value;
  return tokens.ease[value];
}

/**
 * Resolve a distance value — token name, px number, or percentage string.
 */
export function resolveDistance(
  value: DistanceToken | number | string | undefined,
  tokens: MotionTokens,
  fallback: DistanceToken = 'md',
): number | string {
  if (value === undefined) return tokens.distance[fallback];
  if (typeof value === 'number') return value;
  if (value in tokens.distance) {
    return tokens.distance[value as DistanceToken];
  }
  return value; // percentage string passthrough
}

/**
 * Resolve a scale value — token name or raw number.
 */
export function resolveScale(
  value: ScaleToken | number | undefined,
  tokens: MotionTokens,
  fallback: ScaleToken = 'small',
): number {
  if (value === undefined) return tokens.scale[fallback];
  if (typeof value === 'number') return value;
  return tokens.scale[value];
}

/**
 * Resolve a rotation value — token name or raw degrees.
 */
export function resolveRotation(
  value: RotateToken | number | undefined,
  tokens: MotionTokens,
  fallback: RotateToken = 'small',
): number {
  if (value === undefined) return tokens.rotate[fallback];
  if (typeof value === 'number') return value;
  return tokens.rotate[value];
}

/**
 * Resolve a blur value — token name or raw px.
 */
export function resolveBlur(
  value: BlurToken | number | undefined,
  tokens: MotionTokens,
  fallback: BlurToken = 'soft',
): number {
  if (value === undefined) return tokens.fx.blur[fallback];
  if (typeof value === 'number') return value;
  return tokens.fx.blur[value];
}

/**
 * Resolve a spring config — token name or raw config.
 */
export function resolveSpring(
  value: SpringToken | SpringConfig | undefined,
  tokens: MotionTokens,
  fallback: SpringToken = 'snappy',
): SpringConfig {
  if (value === undefined) return tokens.spring[fallback];
  if (typeof value === 'object') return value;
  return tokens.spring[value];
}

/**
 * Resolve a stagger delay — token name or raw frame count.
 */
export function resolveStagger(
  value: StaggerToken | number | undefined,
  tokens: MotionTokens,
  fallback: StaggerToken = 'normal',
): number {
  if (value === undefined) return tokens.stagger[fallback];
  if (typeof value === 'number') return value;
  return tokens.stagger[value];
}

/**
 * Convert a CubicBezier to a Remotion-compatible easing function.
 */
export function bezierToEasing(
  bezier: CubicBezier,
): (t: number) => number {
  const [x1, y1, x2, y2] = bezier;

  return function cubicBezier(t: number): number {
    if (t === 0 || t === 1) return t;

    // Newton-Raphson iteration to solve for t given x
    let guess = t;
    for (let i = 0; i < 8; i++) {
      const currentX = sampleCurve(guess, x1, x2);
      const slope = sampleDerivative(guess, x1, x2);
      if (Math.abs(slope) < 1e-6) break;
      guess -= (currentX - t) / slope;
    }

    return sampleCurve(guess, y1, y2);
  };
}

function sampleCurve(t: number, a: number, b: number): number {
  return ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * (3 * a) + (3 * a) * t;
}

function sampleDerivative(t: number, a: number, b: number): number {
  return (3 * (1 - 3 * b + 3 * a) * t + 2 * (3 * b - 6 * a)) * t + 3 * a;
}
