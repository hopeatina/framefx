import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface SplitTextProps {
  text: string;
  direction?: 'up' | 'down';
  duration?: number;
  delay?: number;
  staggerDelay?: number;
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  lineHeight?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  direction = 'up',
  duration = 12,
  delay = 0,
  staggerDelay = 3,
  fontSize = 48,
  fontWeight = 700,
  fontFamily,
  color = '#ffffff',
  lineHeight = 1.2,
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const lines = text.split('\n');

  return (
    <div style={{ fontSize, fontWeight, fontFamily, color, lineHeight, ...style }} className={className}>
      {lines.map((line, i) => {
        const lineDelay = delay + i * staggerDelay;
        const progress = interpolate(
          frame,
          [lineDelay, lineDelay + duration],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) },
        );

        const translateY = direction === 'up'
          ? interpolate(progress, [0, 1], [100, 0])
          : interpolate(progress, [0, 1], [-100, 0]);

        return (
          <div key={i} style={{ overflow: 'hidden' }}>
            <div style={{ transform: `translateY(${translateY}%)` }}>
              {line}
            </div>
          </div>
        );
      })}
    </div>
  );
};
