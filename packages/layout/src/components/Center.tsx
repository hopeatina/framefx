import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface CenterProps {
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const Center: React.FC<CenterProps> = ({ fill = false, style, className, children }) => {
  const merged: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...style,
  };

  if (fill) {
    return <AbsoluteFill style={merged} className={className}>{children}</AbsoluteFill>;
  }
  return <div style={merged} className={className}>{children}</div>;
};
