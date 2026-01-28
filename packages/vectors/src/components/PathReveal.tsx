import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface PathRevealProps {
  d: string;
  viewBox?: string;
  width?: number;
  height?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  duration?: number;
  delay?: number;
  pathLength?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const PathReveal: React.FC<PathRevealProps> = ({
  d,
  viewBox = '0 0 100 100',
  width = 200,
  height = 200,
  stroke = 'currentColor',
  strokeWidth = 2,
  fill = 'none',
  duration = 30,
  delay = 0,
  pathLength = 1000,
  style,
  className,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [delay, delay + duration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const dashOffset = pathLength * (1 - progress);

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      style={{ overflow: 'visible', ...style }}
      className={className}
    >
      <path
        d={d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        fill={fill}
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
