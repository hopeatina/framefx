import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface TitleCardProps {
  title: string;
  subtitle?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const TitleCard: React.FC<TitleCardProps> = ({
  title,
  subtitle,
  backgroundColor = '#000000',
  textColor = '#ffffff',
  accentColor = '#3B82F6',
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [delay, delay + 15], [30, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const subtitleOpacity = interpolate(frame, [delay + 8, delay + 23], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const lineWidth = interpolate(frame, [delay + 5, delay + 20], [0, 80], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor, justifyContent: 'center', alignItems: 'center', ...style }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: 72,
          fontWeight: 700,
          color: textColor,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}>
          {title}
        </div>
        <div style={{
          width: lineWidth,
          height: 3,
          backgroundColor: accentColor,
          margin: '16px auto',
        }} />
        {subtitle && (
          <div style={{
            fontSize: 28,
            fontWeight: 400,
            color: textColor,
            opacity: subtitleOpacity,
          }}>
            {subtitle}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
