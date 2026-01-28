import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface OverlayProps {
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const Overlay: React.FC<OverlayProps> = ({ style, className, children }) => (
  <AbsoluteFill style={{ position: 'relative', ...style }} className={className}>
    {React.Children.map(children, (child) => (
      <AbsoluteFill>{child}</AbsoluteFill>
    ))}
  </AbsoluteFill>
);
