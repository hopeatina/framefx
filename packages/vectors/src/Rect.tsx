import React from 'react';

export interface RectProps {
  /** Width of the rectangle */
  width: number;
  /** Height of the rectangle */
  height: number;
  /** X position */
  x?: number;
  /** Y position */
  y?: number;
  /** Corner radius */
  rx?: number;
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
 * SVG rectangle primitive.
 *
 * Renders a responsive SVG containing a `<rect>` element with optional
 * rounded corners via `rx`.
 */
export const Rect: React.FC<RectProps> = ({
  width,
  height,
  x = 0,
  y = 0,
  rx = 0,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  style,
  className,
}) => {
  const svgWidth = x + width + strokeWidth;
  const svgHeight = y + height + strokeWidth;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <rect
        x={x + strokeWidth / 2}
        y={y + strokeWidth / 2}
        width={width}
        height={height}
        rx={rx}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};
