import { interpolate, useCurrentFrame } from 'remotion';
import { useTokens } from '../context/MographProvider';
import {
  resolveDuration,
  resolveEase,
  resolveBlur,
  bezierToEasing,
} from '../tokens/resolve';
import type {
  DurationToken,
  EaseToken,
  CubicBezier,
  BlurToken,
} from '../tokens/types';

export interface BlurOptions {
  from?: BlurToken | number;
  to?: number;
  duration?: DurationToken | number;
  delay?: DurationToken | number;
  ease?: EaseToken | CubicBezier;
}

/**
 * Returns an interpolated blur value (px) based on current frame and tokens.
 */
export function useBlur(options: BlurOptions = {}): number {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const {
    from,
    to = 0,
    duration,
    delay = 0,
    ease,
  } = options;

  const resolvedFrom = resolveBlur(from, tokens, 'soft');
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
