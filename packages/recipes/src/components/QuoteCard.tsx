import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface QuoteCardProps {
  quote: string;
  author?: string;
  role?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  author,
  role,
  backgroundColor = '#111111',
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
  const authorOpacity = interpolate(frame, [delay + 12, delay + 27], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const lineWidth = interpolate(frame, [delay + 5, delay + 20], [0, 60], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor, justifyContent: 'center', alignItems: 'center', padding: 80, ...style }}>
      <div style={{ maxWidth: 800, textAlign: 'center' }}>
        <div style={{
          fontSize: 36, fontWeight: 300, color: textColor,
          lineHeight: 1.5, fontStyle: 'italic',
          opacity: quoteOpacity, transform: `translateY(${quoteY}px)`,
        }}>
          &ldquo;{quote}&rdquo;
        </div>
        <div style={{ width: lineWidth, height: 2, backgroundColor: accentColor, margin: '24px auto' }} />
        {author && (
          <div style={{ opacity: authorOpacity }}>
            <div style={{ fontSize: 22, fontWeight: 600, color: textColor }}>{author}</div>
            {role && (
              <div style={{ fontSize: 16, color: textColor, opacity: 0.6, marginTop: 4 }}>{role}</div>
            )}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
