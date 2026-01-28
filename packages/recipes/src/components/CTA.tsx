import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface CTAProps {
  text: string;
  url?: string;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
  borderRadius?: number;
  delay?: number;
  style?: React.CSSProperties;
}

export const CTA: React.FC<CTAProps> = ({
  text,
  backgroundColor = '#3B82F6',
  textColor = '#ffffff',
  fontSize = 20,
  borderRadius = 8,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [delay, delay + 10], [0.8, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.7)),
  });
  const opacity = interpolate(frame, [delay, delay + 8], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{
      display: 'inline-block',
      backgroundColor,
      color: textColor,
      fontSize,
      fontWeight: 600,
      padding: '14px 32px',
      borderRadius,
      transform: `scale(${scale})`,
      opacity,
      ...style,
    }}>
      {text}
    </div>
  );
};
