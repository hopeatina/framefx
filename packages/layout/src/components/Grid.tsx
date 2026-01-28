import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface GridProps {
  columns?: number | string;
  rows?: number | string;
  gap?: number;
  columnGap?: number;
  rowGap?: number;
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const Grid: React.FC<GridProps> = ({
  columns = 1,
  rows,
  gap = 0,
  columnGap,
  rowGap,
  fill = false,
  style,
  className,
  children,
}) => {
  const merged: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: typeof columns === 'number' ? `repeat(${columns}, 1fr)` : columns,
    gridTemplateRows: rows
      ? typeof rows === 'number'
        ? `repeat(${rows}, 1fr)`
        : rows
      : undefined,
    gap,
    columnGap: columnGap ?? undefined,
    rowGap: rowGap ?? undefined,
    ...style,
  };

  if (fill) {
    return (
      <AbsoluteFill style={merged} className={className}>
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <div style={merged} className={className}>
      {children}
    </div>
  );
};
