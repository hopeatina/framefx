import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import {
  useTokens,
  resolveDuration,
  resolveEase,
  bezierToEasing,
} from '@framefx/core';
import type { DurationToken, EaseToken, CubicBezier } from '@framefx/core';

export interface PathRevealProps {
  /** SVG path data (`d` attribute) */
  d: string;
  /** Animation duration in frames or as a token */
  duration?: DurationToken | number;
  /** Delay before animation starts (frames) */
  delay?: number;
  /** Easing token or cubic-bezier tuple */
  ease?: EaseToken | CubicBezier;
  /** Stroke color */
  stroke?: string;
  /** Stroke width */
  strokeWidth?: number;
  /** Fill color (defaults to none during reveal) */
  fill?: string;
  /** SVG width */
  width?: number | string;
  /** SVG height */
  height?: number | string;
  /** SVG viewBox */
  viewBox?: string;
  /** Inline styles applied to the SVG container */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

/**
 * Animated SVG path drawing (line-draw / reveal effect).
 *
 * Uses `pathLength="1"` so the dash-offset animation is normalised
 * regardless of the actual path length. The stroke is progressively
 * revealed from 0 % to 100 % over the configured `duration`.
 */
export const PathReveal: React.FC<PathRevealProps> = ({
  d,
  duration,
  delay = 0,
  ease,
  stroke = '#fff',
  strokeWidth = 2,
  fill = 'none',
  width = '100%',
  height = '100%',
  viewBox,
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const resolvedDuration = resolveDuration(duration, tokens, 'enter');
  const resolvedEase = resolveEase(ease, tokens, 'enter');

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

  // pathLength is set to 1 so dasharray/dashoffset work on a 0-1 scale
  const dashOffset = 1 - progress;

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <path
        d={d}
        pathLength={1}
        stroke={stroke}
        strokeWidth={strokeWidth}
        fill={fill}
        strokeDasharray={1}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
