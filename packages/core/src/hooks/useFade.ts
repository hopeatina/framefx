import { interpolate, useCurrentFrame } from 'remotion';
import { useTokens } from '../context/MographProvider';
import { resolveDuration, resolveEase, bezierToEasing } from '../tokens/resolve';
import type { DurationToken, EaseToken, CubicBezier } from '../tokens/types';

export interface FadeOptions {
  from?: number;
  to?: number;
  duration?: DurationToken | number;
  delay?: DurationToken | number;
  ease?: EaseToken | CubicBezier;
}

/**
 * Returns an interpolated opacity value based on current frame and tokens.
 */
export function useFade(options: FadeOptions = {}): number {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const {
    from = 0,
    to = 1,
    duration,
    delay = 0,
    ease,
  } = options;

  const resolvedDuration = resolveDuration(duration, tokens, 'enter');
  const resolvedDelay = typeof delay === 'number' ? delay : resolveDuration(delay, tokens);
  const resolvedEase = resolveEase(ease, tokens, 'enter');

  const startFrame = resolvedDelay;
  const endFrame = resolvedDelay + resolvedDuration;

  return interpolate(frame, [startFrame, endFrame], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: bezierToEasing(resolvedEase),
  });
}
