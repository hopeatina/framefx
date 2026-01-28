import React from 'react';

export interface RectProps {
  x?: number;
  y?: number;
  width: number;
  height: number;
  rx?: number;
  ry?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Rect: React.FC<RectProps> = ({
  x = 0,
  y = 0,
  width,
  height,
  rx = 0,
  ry,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  opacity = 1,
  style,
  className,
}) => (
  <svg style={{ overflow: 'visible', ...style }} className={className}>
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      ry={ry ?? rx}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      opacity={opacity}
    />
  </svg>
);
