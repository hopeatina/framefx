import React from 'react';

export interface PositionedProps {
  x?: number | string;
  y?: number | string;
  anchor?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

const anchorStyles: Record<string, React.CSSProperties> = {
  'top-left': { top: 0, left: 0 },
  'top-center': { top: 0, left: '50%', transform: 'translateX(-50%)' },
  'top-right': { top: 0, right: 0 },
  'center-left': { top: '50%', left: 0, transform: 'translateY(-50%)' },
  'center': { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  'center-right': { top: '50%', right: 0, transform: 'translateY(-50%)' },
  'bottom-left': { bottom: 0, left: 0 },
  'bottom-center': { bottom: 0, left: '50%', transform: 'translateX(-50%)' },
  'bottom-right': { bottom: 0, right: 0 },
};

export const Positioned: React.FC<PositionedProps> = ({
  x,
  y,
  anchor,
  width,
  height,
  style,
  className,
  children,
}) => {
  const base: React.CSSProperties = {
    position: 'absolute',
    ...(anchor ? anchorStyles[anchor] : {}),
    ...(x !== undefined ? { left: x } : {}),
    ...(y !== undefined ? { top: y } : {}),
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
  };

  return (
    <div style={{ ...base, ...style }} className={className}>
      {children}
    </div>
  );
};
