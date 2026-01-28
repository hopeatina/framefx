import React from 'react';

export interface CircleProps {
  cx?: number;
  cy?: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Circle: React.FC<CircleProps> = ({
  cx = 0,
  cy = 0,
  r,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  opacity = 1,
  style,
  className,
}) => (
  <svg style={{ overflow: 'visible', ...style }} className={className}>
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      opacity={opacity}
    />
  </svg>
);
