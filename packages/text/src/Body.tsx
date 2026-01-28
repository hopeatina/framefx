import React from 'react';

export type BodySize = 'sm' | 'md' | 'lg';
export type BodyLeading = 'tight' | 'normal' | 'relaxed';

export interface BodyProps {
  /** Text size preset */
  size?: BodySize;
  /** Line height preset */
  leading?: BodyLeading;
  /** Text color */
  color?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Text content */
  children: React.ReactNode;
}

const SIZE_MAP: Record<BodySize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

const LEADING_MAP: Record<BodyLeading, number> = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.8,
};

/**
 * Body text component with line height tokens.
 *
 * Provides size and leading presets for consistent body copy
 * across video compositions.
 */
export const Body: React.FC<BodyProps> = ({
  size = 'md',
  leading = 'normal',
  color,
  style,
  className,
  children,
}) => {
  const textStyle: React.CSSProperties = {
    fontSize: `${SIZE_MAP[size]}px`,
    lineHeight: LEADING_MAP[leading],
    color: color ?? 'inherit',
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
