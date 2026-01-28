import { interpolate, useCurrentFrame } from 'remotion';
import { useTokens } from '../context/MographProvider';
import {
  resolveDuration,
  resolveEase,
  resolveDistance,
  bezierToEasing,
} from '../tokens/resolve';
import type {
  DurationToken,
  EaseToken,
  CubicBezier,
  DistanceToken,
} from '../tokens/types';

export type SlideDirection = 'up' | 'down' | 'left' | 'right';

export interface SlideOptions {
  direction?: SlideDirection;
  distance?: DistanceToken | number;
  duration?: DurationToken | number;
  delay?: DurationToken | number;
  ease?: EaseToken | CubicBezier;
}

/**
 * Returns an interpolated translate value (px) for sliding animations.
 * Returns { x, y } offsets to apply as transform.
 */
export function useSlide(options: SlideOptions = {}): { x: number; y: number } {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const {
    direction = 'up',
    distance,
    duration,
    delay = 0,
    ease,
  } = options;

  const resolvedDistance = resolveDistance(distance, tokens, 'md');
  const resolvedDuration = resolveDuration(duration, tokens, 'enter');
  const resolvedDelay = typeof delay === 'number' ? delay : resolveDuration(delay, tokens);
  const resolvedEase = resolveEase(ease, tokens, 'enter');

  const dist = typeof resolvedDistance === 'number' ? resolvedDistance : 50;

  const startFrame = resolvedDelay;
  const endFrame = resolvedDelay + resolvedDuration;

  const progress = interpolate(frame, [startFrame, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: bezierToEasing(resolvedEase),
  });

  switch (direction) {
    case 'up':
      return { x: 0, y: progress * dist };
    case 'down':
      return { x: 0, y: -progress * dist };
    case 'left':
      return { x: progress * dist, y: 0 };
    case 'right':
      return { x: -progress * dist, y: 0 };
  }
}
