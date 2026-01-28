import React from 'react';

export interface LineProps {
  x1?: number;
  y1?: number;
  x2: number;
  y2: number;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Line: React.FC<LineProps> = ({
  x1 = 0,
  y1 = 0,
  x2,
  y2,
  stroke = 'currentColor',
  strokeWidth = 2,
  strokeDasharray,
  opacity = 1,
  style,
  className,
}) => (
  <svg style={{ overflow: 'visible', ...style }} className={className}>
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={strokeDasharray}
      opacity={opacity}
    />
  </svg>
);
