import { interpolate, useCurrentFrame } from 'remotion';
import { useTokens } from '../context/MographProvider';
import {
  resolveDuration,
  resolveEase,
  resolveScale,
  bezierToEasing,
} from '../tokens/resolve';
import type {
  DurationToken,
  EaseToken,
  CubicBezier,
  ScaleToken,
} from '../tokens/types';

export interface ScaleOptions {
  from?: ScaleToken | number;
  to?: number;
  duration?: DurationToken | number;
  delay?: DurationToken | number;
  ease?: EaseToken | CubicBezier;
}

/**
 * Returns an interpolated scale value based on current frame and tokens.
 */
export function useScale(options: ScaleOptions = {}): number {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const {
    from,
    to = 1,
    duration,
    delay = 0,
    ease,
  } = options;

  const resolvedFrom = resolveScale(from, tokens, 'small');
  const resolvedDuration = resolveDuration(duration, tokens, 'enter');
  const resolvedDelay = typeof delay === 'number' ? delay : resolveDuration(delay, tokens);
  const resolvedEase = resolveEase(ease, tokens, 'enter');

  const startFrame = resolvedDelay;
  const endFrame = resolvedDelay + resolvedDuration;

  return interpolate(frame, [startFrame, endFrame], [resolvedFrom, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: bezierToEasing(resolvedEase),
  });
}
