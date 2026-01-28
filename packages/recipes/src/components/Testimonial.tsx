import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface TestimonialProps {
  quote: string;
  name: string;
  title?: string;
  avatarUrl?: string;
  textColor?: string;
  accentColor?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const Testimonial: React.FC<TestimonialProps> = ({
  quote,
  name,
  title,
  avatarUrl,
  textColor = '#ffffff',
  accentColor = '#3B82F6',
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const quoteOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const quoteY = interpolate(frame, [delay, delay + 15], [20, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const authorOpacity = interpolate(frame, [delay + 10, delay + 22], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ maxWidth: 700, ...style }}>
      <div style={{
        fontSize: 48,
        color: accentColor,
        lineHeight: 1,
        opacity: quoteOpacity,
      }}>
        &ldquo;
      </div>
      <div style={{
        fontSize: 28,
        color: textColor,
        fontStyle: 'italic',
        lineHeight: 1.5,
        opacity: quoteOpacity,
        transform: `translateY(${quoteY}px)`,
        marginTop: -20,
      }}>
        {quote}
      </div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginTop: 24,
        opacity: authorOpacity,
      }}>
        {avatarUrl && (
          <img
            src={avatarUrl}
            style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }}
          />
        )}
        <div>
          <div style={{ fontSize: 18, fontWeight: 600, color: textColor }}>{name}</div>
          {title && (
            <div style={{ fontSize: 14, color: textColor, opacity: 0.7 }}>{title}</div>
          )}
        </div>
      </div>
    </div>
  );
};
