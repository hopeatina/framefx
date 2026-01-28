import React from 'react';
import { useTokens } from '@framefx/core';

/** Spacing token keys supported by layout components */
export type SpacingToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/** Mapping from spacing tokens to pixel values */
const SPACING_MAP: Record<SpacingToken, number> = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export interface StackProps {
  /** Gap between children. Accepts a spacing token or a raw pixel number. */
  gap?: SpacingToken | number;
  /** Flex align-items value */
  align?: React.CSSProperties['alignItems'];
  /** Flex justify-content value */
  justify?: React.CSSProperties['justifyContent'];
  /** Stack direction */
  direction?: 'vertical' | 'horizontal';
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  children?: React.ReactNode;
}

/**
 * Resolves a gap value from either a spacing token or a raw number.
 * When the value is a token string, looks it up in the spacing map.
 * Falls back to 0 if undefined.
 */
export function resolveGap(gap: SpacingToken | number | undefined): number {
  if (gap === undefined) return 0;
  if (typeof gap === 'number') return gap;
  return SPACING_MAP[gap] ?? 0;
}

/**
 * Flex container with token-based spacing.
 *
 * Lays out children vertically (column) or horizontally (row) with
 * consistent gap spacing derived from the design token scale.
 */
export const Stack: React.FC<StackProps> = ({
  gap,
  align,
  justify,
  direction = 'vertical',
  style,
  className,
  children,
}) => {
  // Access tokens context (available even without provider via defaults)
  useTokens();

  const resolvedGap = resolveGap(gap);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    gap: resolvedGap,
    alignItems: align,
    justifyContent: justify,
    ...style,
  };

  return (
    <div className={className} style={containerStyle}>
      {children}
    </div>
  );
};
