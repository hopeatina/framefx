import React from 'react';

export interface ContainerProps {
  maxWidth?: number;
  padding?: number | [number, number];
  center?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({
  maxWidth = 1200,
  padding = 48,
  center = true,
  style,
  className,
  children,
}) => {
  const [py, px] = Array.isArray(padding) ? padding : [padding, padding];

  const merged: React.CSSProperties = {
    maxWidth,
    width: '100%',
    padding: `${py}px ${px}px`,
    ...(center ? { margin: '0 auto' } : {}),
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <div style={merged} className={className}>
      {children}
    </div>
  );
};
