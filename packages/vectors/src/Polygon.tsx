import React from 'react';

export interface PolygonProps {
  /** Number of sides */
  sides: number;
  /** Size (circumradius) of the polygon */
  size: number;
  /** Fill color */
  fill?: string;
  /** Stroke color */
  stroke?: string;
  /** Stroke width */
  strokeWidth?: number;
  /** Rotation in degrees */
  rotation?: number;
  /** Inline styles applied to the SVG container */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

/**
 * Generate the vertex string for a regular N-sided polygon centered at
 * (cx, cy) with a given circumradius.
 */
function regularPolygonPoints(
  sides: number,
  radius: number,
  cx: number,
  cy: number,
): string {
  const points: string[] = [];
  const angleStep = (2 * Math.PI) / sides;
  // Start at -90deg so the first vertex is at the top
  const startAngle = -Math.PI / 2;

  for (let i = 0; i < sides; i++) {
    const angle = startAngle + i * angleStep;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    points.push(`${x.toFixed(4)},${y.toFixed(4)}`);
  }

  return points.join(' ');
}

/**
 * Regular polygon primitive.
 *
 * Renders an N-sided regular polygon inside a responsive SVG.  The `size`
 * prop controls the circumradius (distance from centre to vertex).
 */
export const Polygon: React.FC<PolygonProps> = ({
  sides,
  size,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  rotation = 0,
  style,
  className,
}) => {
  const svgSize = size * 2 + strokeWidth;
  const center = svgSize / 2;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${svgSize} ${svgSize}`}
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <polygon
        points={regularPolygonPoints(sides, size, center, center)}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        transform={`rotate(${rotation}, ${center}, ${center})`}
      />
    </svg>
  );
};
