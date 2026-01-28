import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import {
  useTokens,
  useFade,
  useScale,
  resolveDuration,
  resolveEase,
  bezierToEasing,
} from '@framefx/core';
import type { DurationToken, EaseToken, CubicBezier } from '@framefx/core';

export type IconAnimation = 'draw' | 'fade' | 'scale';

export interface IconRevealProps {
  /** The icon to render (any React node, typically an SVG icon component) */
  icon: React.ReactNode;
  /** Reveal animation style */
  animation?: IconAnimation;
  /** Animation duration in frames or as a token */
  duration?: DurationToken | number;
  /** Delay before animation starts (frames) */
  delay?: number;
  /** Icon size in pixels */
  size?: number;
  /** Icon color */
  color?: string;
  /** Inline styles applied to the wrapper */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

/**
 * Icon with a reveal animation.
 *
 * - `'draw'`  -- stroke-dashoffset reveal (line-draw effect).
 * - `'fade'`  -- simple opacity fade-in via `useFade`.
 * - `'scale'` -- scale-up entrance via `useScale`.
 */
export const IconReveal: React.FC<IconRevealProps> = ({
  icon,
  animation = 'fade',
  duration,
  delay = 0,
  size = 48,
  color,
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  // ── Draw animation ──────────────────────────────────────────────
  if (animation === 'draw') {
    const resolvedDuration = resolveDuration(duration, tokens, 'enter');
    const resolvedEase = resolveEase(undefined, tokens, 'enter');

    const progress = interpolate(
      frame,
      [delay, delay + resolvedDuration],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: bezierToEasing(resolvedEase),
      },
    );

    const dashOffset = 1 - progress;

    return (
      <div
        style={{
          width: size,
          height: size,
          color,
          ...style,
        }}
        className={className}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          xmlns="http://www.w3.org/2000/svg"
          style={{
            overflow: 'visible',
          }}
        >
          <g
            style={{
              strokeDasharray: 1,
              strokeDashoffset: dashOffset,
            }}
          >
            {icon}
          </g>
        </svg>
      </div>
    );
  }

  // ── Fade animation ──────────────────────────────────────────────
  if (animation === 'fade') {
    const opacity = useFade({ from: 0, to: 1, duration, delay });

    return (
      <div
        style={{
          width: size,
          height: size,
          opacity,
          color,
          ...style,
        }}
        className={className}
      >
        {icon}
      </div>
    );
  }

  // ── Scale animation ─────────────────────────────────────────────
  const scale = useScale({ from: 0, to: 1, duration, delay });

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `scale(${scale})`,
        color,
        ...style,
      }}
      className={className}
    >
      {icon}
    </div>
  );
};
