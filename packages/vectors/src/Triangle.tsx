import React from 'react';

export type TriangleDirection = 'up' | 'down' | 'left' | 'right';

export interface TriangleProps {
  /** Size of the bounding box (equilateral triangle inscribed) */
  size: number;
  /** Direction the triangle points */
  direction?: TriangleDirection;
  /** Fill color */
  fill?: string;
  /** Stroke color */
  stroke?: string;
  /** Stroke width */
  strokeWidth?: number;
  /** Inline styles applied to the SVG container */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

/**
 * Compute the three vertices of an equilateral triangle that fits
 * inside a `size x size` box, pointing in the given direction.
 */
function trianglePoints(size: number, direction: TriangleDirection): string {
  switch (direction) {
    case 'up':
      return `${size / 2},0 ${size},${size} 0,${size}`;
    case 'down':
      return `0,0 ${size},0 ${size / 2},${size}`;
    case 'left':
      return `${size},0 ${size},${size} 0,${size / 2}`;
    case 'right':
      return `0,0 ${size},${size / 2} 0,${size}`;
  }
}

/**
 * SVG triangle primitive.
 *
 * Renders an equilateral triangle pointing in the specified direction
 * within a responsive SVG.
 */
export const Triangle: React.FC<TriangleProps> = ({
  size,
  direction = 'up',
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  style,
  className,
}) => {
  const svgSize = size + strokeWidth;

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
        points={trianglePoints(size, direction)}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        transform={`translate(${strokeWidth / 2}, ${strokeWidth / 2})`}
      />
    </svg>
  );
};
