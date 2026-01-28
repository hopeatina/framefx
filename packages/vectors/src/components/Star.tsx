import React from 'react';

export interface StarProps {
  cx?: number;
  cy?: number;
  points?: number; // number of star points, default 5
  outerRadius: number;
  innerRadius?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rotation?: number; // degrees
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

function generateStarPoints(
  cx: number,
  cy: number,
  numPoints: number,
  outerR: number,
  innerR: number,
  rotation: number,
): string {
  const points: string[] = [];
  const angleStep = Math.PI / numPoints;
  const rotationRad = (rotation * Math.PI) / 180;

  for (let i = 0; i < numPoints * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * angleStep - Math.PI / 2 + rotationRad;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    points.push(`${x},${y}`);
  }

  return points.join(' ');
}

export const Star: React.FC<StarProps> = ({
  cx = 0,
  cy = 0,
  points: numPoints = 5,
  outerRadius,
  innerRadius,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  rotation = 0,
  opacity = 1,
  style,
  className,
}) => {
  const inner = innerRadius ?? outerRadius * 0.4;
  const starPoints = generateStarPoints(cx, cy, numPoints, outerRadius, inner, rotation);

  return (
    <svg style={{ overflow: 'visible', ...style }} className={className}>
      <polygon
        points={starPoints}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        opacity={opacity}
      />
    </svg>
  );
};
