import React from 'react';

export interface KickerProps {
  /** Font size in pixels */
  size?: number;
  /** Font weight */
  weight?: 'normal' | 'bold' | 'light';
  /** Transform text to uppercase */
  uppercase?: boolean;
  /** Letter spacing in pixels or CSS value */
  letterSpacing?: number | string;
  /** Text color */
  color?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Text content */
  children: React.ReactNode;
}

const WEIGHT_MAP: Record<string, number> = {
  light: 300,
  normal: 500,
  bold: 700,
};

/**
 * Kicker/label text component.
 *
 * Renders small uppercase label text commonly used above headlines
 * (e.g., category labels, section markers, eyebrow text).
 */
export const Kicker: React.FC<KickerProps> = ({
  size = 14,
  weight = 'bold',
  uppercase = true,
  letterSpacing = 2,
  color,
  style,
  className,
  children,
}) => {
  const resolvedSpacing =
    typeof letterSpacing === 'number' ? `${letterSpacing}px` : letterSpacing;

  const textStyle: React.CSSProperties = {
    fontSize: `${size}px`,
    fontWeight: WEIGHT_MAP[weight] ?? 500,
    textTransform: uppercase ? 'uppercase' : 'none',
    letterSpacing: resolvedSpacing,
    color: color ?? 'inherit',
    lineHeight: 1.2,
    margin: 0,
    padding: 0,
    ...style,
  };

  return (
    <span style={textStyle} className={className}>
      {children}
    </span>
  );
};
