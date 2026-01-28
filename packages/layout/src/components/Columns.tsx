import React from 'react';

export interface ColumnsProps {
  /** Number of equal-width columns. */
  count: number;
  /** Gap between columns in pixels (default: 0). */
  gap?: number;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

/**
 * Distributes children across `count` equal-width columns using CSS Grid.
 */
export const Columns: React.FC<ColumnsProps> = ({
  count,
  gap = 0,
  style,
  className,
  children,
}) => {
  const merged: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${count}, 1fr)`,
    gap,
    width: '100%',
    height: '100%',
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <div style={merged} className={className}>
      {children}
    </div>
  );
};
