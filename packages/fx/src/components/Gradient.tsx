import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export interface GradientProps {
  colors: string[];
  type?: 'linear' | 'radial';
  angle?: number;
  animate?: boolean;
  speed?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const Gradient: React.FC<GradientProps> = ({
  colors,
  type = 'linear',
  angle = 135,
  animate = false,
  speed = 1,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const currentAngle = animate ? angle + frame * speed : angle;

  const colorStops = colors
    .map((c, i) => `${c} ${(i / (colors.length - 1)) * 100}%`)
    .join(', ');

  const background =
    type === 'linear'
      ? `linear-gradient(${currentAngle}deg, ${colorStops})`
      : `radial-gradient(circle, ${colorStops})`;

  return (
    <AbsoluteFill style={{ background, ...style }}>
      {children}
    </AbsoluteFill>
  );
};
