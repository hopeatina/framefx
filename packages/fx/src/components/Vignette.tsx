import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface VignetteProps {
  intensity?: number; // 0-1, default 0.5
  color?: string;
  style?: React.CSSProperties;
}

export const Vignette: React.FC<VignetteProps> = ({
  intensity = 0.5,
  color = '#000000',
  style,
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, transparent 40%, ${color} 100%)`,
      opacity: intensity,
      pointerEvents: 'none',
      ...style,
    }}
  />
);
