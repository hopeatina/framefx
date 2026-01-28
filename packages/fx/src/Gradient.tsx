import React from 'react';
import { useCurrentFrame } from 'remotion';

/** Supported CSS gradient types */
export type GradientType = 'linear' | 'radial' | 'conic';

export interface GradientProps {
  /** Gradient type. Default: 'linear' */
  type?: GradientType;
  /** Starting angle in degrees (applies to linear and conic). Default: 0 */
  angle?: number;
  /** Color stops. At least two colors expected */
  colors: string[];
  /** Animate the gradient rotation over time. Default: false */
  animate?: boolean;
  /** Animation speed — degrees per frame. Default: 1 */
  speed?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Child elements rendered on top of the gradient */
  children?: React.ReactNode;
}

/**
 * Animated gradient background.
 *
 * Renders a `linear`, `radial`, or `conic` CSS gradient.
 * When `animate` is true, the gradient angle rotates smoothly
 * over time using `useCurrentFrame()`.
 */
export const Gradient: React.FC<GradientProps> = ({
  type = 'linear',
  angle = 0,
  colors,
  animate = false,
  speed = 1,
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();

  const currentAngle = animate ? angle + frame * speed : angle;
  const colorStops = colors.join(', ');

  let background: string;

  switch (type) {
    case 'radial':
      // For radial gradients the angle is ignored; animation rotates via
      // a CSS transform instead.
      background = `radial-gradient(circle, ${colorStops})`;
      break;
    case 'conic':
      background = `conic-gradient(from ${currentAngle}deg, ${colorStops})`;
      break;
    case 'linear':
    default:
      background = `linear-gradient(${currentAngle}deg, ${colorStops})`;
      break;
  }

  return (
    <div
      className={className}
      style={{
        width: '100%',
        height: '100%',
        background,
        ...(type === 'radial' && animate
          ? { transform: `rotate(${currentAngle}deg)` }
          : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
