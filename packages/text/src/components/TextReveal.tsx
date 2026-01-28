import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export type RevealDirection = 'left' | 'right' | 'up' | 'down';

export interface TextRevealProps {
  text: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  fontSize = 48,
  fontWeight = 700,
  fontFamily,
  color = '#ffffff',
  direction = 'up',
  delay = 0,
  duration = 15,
  style,
  className,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const clipPaths: Record<RevealDirection, string> = {
    left: `inset(0 ${(1 - progress) * 100}% 0 0)`,
    right: `inset(0 0 0 ${(1 - progress) * 100}%)`,
    up: `inset(${(1 - progress) * 100}% 0 0 0)`,
    down: `inset(0 0 ${(1 - progress) * 100}% 0)`,
  };

  const transforms: Record<RevealDirection, string> = {
    left: `translateX(${(1 - progress) * -20}px)`,
    right: `translateX(${(1 - progress) * 20}px)`,
    up: `translateY(${(1 - progress) * 20}px)`,
    down: `translateY(${(1 - progress) * -20}px)`,
  };

  return (
    <div
      style={{
        clipPath: clipPaths[direction],
        transform: transforms[direction],
        fontSize,
        fontWeight,
        fontFamily,
        color,
        ...style,
      }}
      className={className}
    >
      {text}
    </div>
  );
};
