import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface IconRevealProps {
  size?: number;
  color?: string;
  duration?: number;
  delay?: number;
  effect?: 'draw' | 'fade' | 'scale';
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const IconReveal: React.FC<IconRevealProps> = ({
  size = 48,
  color = 'currentColor',
  duration = 20,
  delay = 0,
  effect = 'draw',
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [delay, delay + duration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  const effectStyles: React.CSSProperties =
    effect === 'fade'
      ? { opacity: progress }
      : effect === 'scale'
      ? { opacity: progress, transform: `scale(${interpolate(progress, [0, 1], [0.5, 1])})` }
      : { opacity: progress };

  return (
    <div
      style={{
        width: size,
        height: size,
        color,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...effectStyles,
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
};
