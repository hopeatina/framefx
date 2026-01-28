import React from 'react';

export interface AspectRatioProps {
  ratio?: number; // width/height, e.g., 16/9
  maxWidth?: number | string;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const AspectRatio: React.FC<AspectRatioProps> = ({
  ratio = 16 / 9,
  maxWidth = '100%',
  style,
  className,
  children,
}) => (
  <div
    style={{
      position: 'relative',
      width: '100%',
      maxWidth,
      ...style,
    }}
    className={className}
  >
    <div style={{ paddingBottom: `${(1 / ratio) * 100}%` }} />
    <div style={{ position: 'absolute', inset: 0 }}>{children}</div>
  </div>
);
