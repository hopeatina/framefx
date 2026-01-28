import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface LogoRevealProps {
  effect?: 'fade' | 'scale' | 'blur' | 'wipe';
  duration?: number;
  delay?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const LogoReveal: React.FC<LogoRevealProps> = ({
  effect = 'scale',
  duration = 20,
  delay = 0,
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

  const effectStyles: React.CSSProperties = (() => {
    switch (effect) {
      case 'fade':
        return { opacity: progress };
      case 'scale':
        return { opacity: progress, transform: `scale(${interpolate(progress, [0, 1], [0.7, 1])})` };
      case 'blur': {
        const blur = interpolate(progress, [0, 1], [20, 0]);
        return { opacity: progress, filter: blur > 0.1 ? `blur(${blur}px)` : undefined };
      }
      case 'wipe':
        return { clipPath: `inset(0 ${interpolate(progress, [0, 1], [100, 0])}% 0 0)` };
      default:
        return { opacity: progress };
    }
  })();

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', ...effectStyles, ...style }}>
      {children}
    </AbsoluteFill>
  );
};
