import React from 'react';

export interface TriangleProps {
  size: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

const pointsMap = (size: number): Record<string, string> => ({
  up: `${size / 2},0 ${size},${size} 0,${size}`,
  down: `0,0 ${size},0 ${size / 2},${size}`,
  left: `${size},0 ${size},${size} 0,${size / 2}`,
  right: `0,0 ${size},${size / 2} 0,${size}`,
});

export const Triangle: React.FC<TriangleProps> = ({
  size,
  direction = 'up',
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  opacity = 1,
  style,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${size} ${size}`}
    style={{ overflow: 'visible', ...style }}
    className={className}
  >
    <polygon
      points={pointsMap(size)[direction]}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      opacity={opacity}
    />
  </svg>
);
