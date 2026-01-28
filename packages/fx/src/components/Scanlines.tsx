import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export interface ScanlinesProps {
  lineHeight?: number;
  gap?: number;
  color?: string;
  opacity?: number;
  animate?: boolean;
  speed?: number;
  style?: React.CSSProperties;
}

export const Scanlines: React.FC<ScanlinesProps> = ({
  lineHeight = 2,
  gap = 4,
  color = '#000000',
  opacity = 0.15,
  animate = false,
  speed = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const offset = animate ? (frame * speed) % (lineHeight + gap) : 0;

  const totalSize = lineHeight + gap;
  const gradientPct = (lineHeight / totalSize) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundImage: `repeating-linear-gradient(
          0deg,
          ${color} 0px,
          ${color} ${lineHeight}px,
          transparent ${lineHeight}px,
          transparent ${totalSize}px
        )`,
        backgroundPosition: `0 ${offset}px`,
        backgroundSize: `100% ${totalSize}px`,
        opacity,
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
};
