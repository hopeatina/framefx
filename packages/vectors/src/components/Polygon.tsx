import React, { useMemo } from 'react';

export interface PolygonProps {
  sides: number;
  size: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rotation?: number;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Polygon: React.FC<PolygonProps> = ({
  sides,
  size,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  rotation = -90,
  opacity = 1,
  style,
  className,
}) => {
  const points = useMemo(() => {
    const r = size / 2;
    const angleStep = (2 * Math.PI) / sides;
    const rotRad = (rotation * Math.PI) / 180;
    return Array.from({ length: sides }, (_, i) => {
      const angle = i * angleStep + rotRad;
      const x = r + r * Math.cos(angle);
      const y = r + r * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');
  }, [sides, size, rotation]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ overflow: 'visible', ...style }}
      className={className}
    >
      <polygon
        points={points}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        opacity={opacity}
      />
    </svg>
  );
};
