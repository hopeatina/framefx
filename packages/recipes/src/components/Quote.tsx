import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface QuoteProps {
  text: string;
  author?: string;
  fontSize?: number;
  color?: string;
  accentColor?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const Quote: React.FC<QuoteProps> = ({
  text,
  author,
  fontSize = 36,
  color = '#ffffff',
  accentColor = '#3B82F6',
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const quoteOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const barHeight = interpolate(frame, [delay, delay + 20], [0, 100], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const authorOpacity = interpolate(frame, [delay + 15, delay + 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ display: 'flex', gap: 24, ...style }}>
      <div style={{
        width: 4,
        backgroundColor: accentColor,
        height: `${barHeight}%`,
        flexShrink: 0,
      }} />
      <div>
        <div style={{
          fontSize,
          fontStyle: 'italic',
          color,
          opacity: quoteOpacity,
          lineHeight: 1.4,
        }}>
          &ldquo;{text}&rdquo;
        </div>
        {author && (
          <div style={{
            fontSize: fontSize * 0.5,
            color,
            opacity: authorOpacity,
            marginTop: 16,
          }}>
            &mdash; {author}
          </div>
        )}
      </div>
    </div>
  );
};
