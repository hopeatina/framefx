import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export interface TextBaseProps {
  text?: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  lineHeight?: number;
  letterSpacing?: number;
  textAlign?: 'left' | 'center' | 'right';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  maxLines?: number;
  animate?: boolean;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
  className?: string;
  children?: React.ReactNode;
}

export const TextBase: React.FC<TextBaseProps> = ({
  text,
  fontSize = 32,
  fontWeight = 400,
  fontFamily,
  color = '#ffffff',
  lineHeight = 1.2,
  letterSpacing = 0,
  textAlign = 'left',
  textTransform = 'none',
  maxLines,
  animate = false,
  delay = 0,
  duration = 15,
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let opacity = 1;
  let translateY = 0;

  if (animate) {
    const startFrame = delay;
    const endFrame = delay + duration;
    opacity = interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    translateY = interpolate(frame, [startFrame, endFrame], [20, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  }

  const merged: React.CSSProperties = {
    fontSize,
    fontWeight,
    fontFamily,
    color,
    lineHeight,
    letterSpacing,
    textAlign,
    textTransform,
    ...(maxLines
      ? {
          display: '-webkit-box',
          WebkitLineClamp: maxLines,
          WebkitBoxOrient: 'vertical' as const,
          overflow: 'hidden',
        }
      : {}),
    ...(animate
      ? {
          opacity,
          transform: `translateY(${translateY}px)`,
        }
      : {}),
    ...style,
  };

  return (
    <div style={merged} className={className}>
      {text ?? children}
    </div>
  );
};
