import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface CharacterSplitProps {
  text: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  stagger?: number; // frames between each character
  delay?: number;
  duration?: number; // per-character animation duration
  style?: React.CSSProperties;
  className?: string;
}

export const CharacterSplit: React.FC<CharacterSplitProps> = ({
  text,
  fontSize = 48,
  fontWeight = 700,
  fontFamily,
  color = '#ffffff',
  stagger = 2,
  delay = 0,
  duration = 10,
  style,
  className,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'flex',
        fontSize,
        fontWeight,
        fontFamily,
        color,
        ...style,
      }}
      className={className}
    >
      {text.split('').map((char, i) => {
        const charDelay = delay + i * stagger;
        const opacity = interpolate(frame, [charDelay, charDelay + duration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const y = interpolate(frame, [charDelay, charDelay + duration], [20, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });

        return (
          <span
            key={`${i}-${char}`}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${y}px)`,
              whiteSpace: char === ' ' ? 'pre' : undefined,
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};
