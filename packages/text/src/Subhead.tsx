import React from 'react';

export interface SubheadProps {
  /** Font size in pixels */
  size?: number;
  /** Font weight */
  weight?: 'normal' | 'bold' | 'light';
  /** Text alignment */
  align?: React.CSSProperties['textAlign'];
  /** Font family */
  fontFamily?: string;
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
  normal: 400,
  bold: 600,
};

/**
 * Subheading text component.
 *
 * Renders styled subheading text with sensible defaults
 * for use beneath headlines and titles.
 */
export const Subhead: React.FC<SubheadProps> = ({
  size = 32,
  weight = 'normal',
  align = 'center',
  fontFamily,
  color,
  style,
  className,
  children,
}) => {
  const textStyle: React.CSSProperties = {
    fontSize: `${size}px`,
    fontWeight: WEIGHT_MAP[weight] ?? 400,
    fontFamily: fontFamily ?? 'inherit',
    color: color ?? 'inherit',
    textAlign: align,
    lineHeight: 1.3,
    margin: 0,
    padding: 0,
    ...style,
  };

  return (
    <div style={textStyle} className={className}>
      {children}
    </div>
  );
};
