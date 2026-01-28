import React from 'react';

export interface CircleProps {
  /** Radius of the circle */
  radius: number;
  /** Center X coordinate */
  cx?: number;
  /** Center Y coordinate */
  cy?: number;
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
 * SVG circle primitive.
 *
 * Renders a responsive SVG containing a `<circle>` element.
 * If `cx` / `cy` are omitted they default to the center of the viewBox
 * (i.e. equal to `radius`).
 */
export const Circle: React.FC<CircleProps> = ({
  radius,
  cx,
  cy,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  style,
  className,
}) => {
  const centerX = cx ?? radius;
  const centerY = cy ?? radius;
  const svgSize = Math.max(centerX + radius, centerY + radius) + strokeWidth;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${svgSize} ${svgSize}`}
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <circle
        cx={centerX}
        cy={centerY}
        r={radius}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};
