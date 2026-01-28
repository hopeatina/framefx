import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export interface GlowProps {
  color?: string;
  intensity?: number; // blur radius, default 40
  opacity?: number;
  animate?: boolean;
  speed?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const Glow: React.FC<GlowProps> = ({
  color = '#ffffff',
  intensity = 40,
  opacity = 0.5,
  animate = false,
  speed = 0.02,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const animatedOpacity = animate
    ? opacity * (0.7 + 0.3 * Math.sin(frame * speed * Math.PI * 2))
    : opacity;

  return (
    <AbsoluteFill style={{ position: 'relative', ...style }}>
      {children}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: `blur(${intensity}px)`,
          opacity: animatedOpacity,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};
