import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export interface AnimatedTextProps {
  text: string;
  by?: 'char' | 'word' | 'line';
  staggerDelay?: number;
  duration?: number;
  delay?: number;
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  lineHeight?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  by = 'char',
  staggerDelay = 2,
  duration = 10,
  delay = 0,
  fontSize = 32,
  fontWeight = 400,
  fontFamily,
  color = '#ffffff',
  lineHeight = 1.2,
  style,
  className,
}) => {
  const frame = useCurrentFrame();

  const units = by === 'char'
    ? text.split('')
    : by === 'word'
    ? text.split(/(\s+)/)
    : text.split('\n');

  return (
    <div
      style={{
        fontSize,
        fontWeight,
        fontFamily,
        color,
        lineHeight,
        display: 'flex',
        flexWrap: 'wrap',
        ...style,
      }}
      className={className}
    >
      {units.map((unit, i) => {
        const unitDelay = delay + i * staggerDelay;
        const opacity = interpolate(
          frame,
          [unitDelay, unitDelay + duration],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) },
        );
        const y = interpolate(
          frame,
          [unitDelay, unitDelay + duration],
          [12, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) },
        );

        if (unit === ' ' || /^\s+$/.test(unit)) {
          return <span key={i}>&nbsp;</span>;
        }

        return (
          <span
            key={i}
            style={{
              opacity,
              transform: `translateY(${y}px)`,
              display: 'inline-block',
              whiteSpace: 'pre',
            }}
          >
            {unit}
          </span>
        );
      })}
    </div>
  );
};
