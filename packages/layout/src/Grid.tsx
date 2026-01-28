import React from 'react';
import { useTokens } from '@framefx/core';
import type { SpacingToken } from './Stack';
import { resolveGap } from './Stack';

export interface GridProps {
  /** Number of equal-width columns */
  columns: number;
  /** Gap between all cells. Accepts a spacing token or raw pixel number. */
  gap?: SpacingToken | number;
  /** Row gap override. When provided, overrides the vertical gap. */
  rowGap?: SpacingToken | number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  children?: React.ReactNode;
}

/**
 * CSS Grid layout with token-based gaps.
 *
 * Creates an equal-column grid using `grid-template-columns: repeat(n, 1fr)`.
 * Gap values can be spacing tokens or raw pixel numbers.
 */
export const Grid: React.FC<GridProps> = ({
  columns,
  gap,
  rowGap,
  style,
  className,
  children,
}) => {
  useTokens();

  const resolvedGap = resolveGap(gap);
  const resolvedRowGap = rowGap !== undefined ? resolveGap(rowGap) : undefined;

  const containerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: resolvedGap,
    rowGap: resolvedRowGap,
    ...style,
  };

  return (
    <div className={className} style={containerStyle}>
      {children}
    </div>
  );
};
