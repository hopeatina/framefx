import React from 'react';
import { Title } from './Title';
import type { TitleWeight } from './Title';

export interface HeadlineProps {
  /** Maximum font size in pixels */
  maxSize?: number;
  /** Minimum font size in pixels */
  minSize?: number;
  /** Text alignment */
  align?: React.CSSProperties['textAlign'];
  /** Font weight */
  weight?: TitleWeight;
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

/**
 * Large headline text component.
 *
 * Wraps Title with `fit="width"` for auto-scaling headline text
 * that fills the available horizontal space.
 */
export const Headline: React.FC<HeadlineProps> = ({
  maxSize = 120,
  minSize = 32,
  align = 'center',
  weight = 'bold',
  fontFamily,
  color,
  style,
  className,
  children,
}) => {
  return (
    <Title
      fit="width"
      maxSize={maxSize}
      minSize={minSize}
      align={align}
      weight={weight}
      fontFamily={fontFamily}
      color={color}
      style={style}
      className={className}
    >
      {children}
    </Title>
  );
};
