import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface EndCardProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const EndCard: React.FC<EndCardProps> = ({
  title = 'Thanks for watching',
  subtitle,
  ctaText,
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
  const titleScale = interpolate(frame, [delay, delay + 15], [0.9, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const subtitleOpacity = interpolate(frame, [delay + 10, delay + 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const ctaOpacity = interpolate(frame, [delay + 20, delay + 35], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const ctaY = interpolate(frame, [delay + 20, delay + 35], [20, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor, justifyContent: 'center', alignItems: 'center', ...style }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: 64, fontWeight: 700, color: textColor,
          opacity: titleOpacity, transform: `scale(${titleScale})`,
        }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 24, color: textColor, opacity: subtitleOpacity, marginTop: 16 }}>
            {subtitle}
          </div>
        )}
        {ctaText && (
          <div style={{
            marginTop: 32, display: 'inline-block',
            padding: '12px 32px', backgroundColor: accentColor,
            color: textColor, fontSize: 20, fontWeight: 600,
            borderRadius: 6, opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
          }}>
            {ctaText}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
