import React from 'react';

export interface ArrowProps {
  x1?: number;
  y1?: number;
  x2: number;
  y2: number;
  stroke?: string;
  strokeWidth?: number;
  headSize?: number;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Arrow: React.FC<ArrowProps> = ({
  x1 = 0,
  y1 = 0,
  x2,
  y2,
  stroke = 'currentColor',
  strokeWidth = 2,
  headSize = 10,
  opacity = 1,
  style,
  className,
}) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headAngle = Math.PI / 6; // 30 degrees

  const head1x = x2 - headSize * Math.cos(angle - headAngle);
  const head1y = y2 - headSize * Math.sin(angle - headAngle);
  const head2x = x2 - headSize * Math.cos(angle + headAngle);
  const head2y = y2 - headSize * Math.sin(angle + headAngle);

  return (
    <svg style={{ overflow: 'visible', ...style }} className={className}>
      <g opacity={opacity}>
        <line
          x1={x1} y1={y1} x2={x2} y2={y2}
          stroke={stroke} strokeWidth={strokeWidth}
        />
        <polyline
          points={`${head1x},${head1y} ${x2},${y2} ${head2x},${head2y}`}
          fill="none" stroke={stroke} strokeWidth={strokeWidth}
          strokeLinecap="round" strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
