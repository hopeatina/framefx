import React from 'react';

export interface AspectProps {
  ratio: number;
  maxWidth?: number;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const Aspect: React.FC<AspectProps> = ({
  ratio,
  maxWidth,
  style,
  className,
  children,
}) => {
  const merged: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    maxWidth,
    aspectRatio: `${ratio}`,
    overflow: 'hidden',
    ...style,
  };

  return (
    <div style={merged} className={className}>
      {children}
    </div>
  );
};
