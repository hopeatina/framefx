import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface BlurProps {
  radius?: number;
  animate?: boolean;
  delay?: number;
  duration?: number;
  direction?: 'in' | 'out'; // blur-in (sharp to blur) or blur-out (blur to sharp)
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const Blur: React.FC<BlurProps> = ({
  radius = 10,
  animate = false,
  delay = 0,
  duration = 15,
  direction = 'out',
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  let currentBlur = radius;
  if (animate) {
    const [from, to] = direction === 'out' ? [radius, 0] : [0, radius];
    currentBlur = interpolate(frame, [delay, delay + duration], [from, to], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  }

  return (
    <AbsoluteFill style={{ filter: `blur(${currentBlur}px)`, ...style }}>
      {children}
    </AbsoluteFill>
  );
};
