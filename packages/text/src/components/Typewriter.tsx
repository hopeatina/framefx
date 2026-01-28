import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export interface TypewriterProps {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  speed?: number; // frames per character
  delay?: number;
  cursor?: boolean;
  cursorChar?: string;
  style?: React.CSSProperties;
  className?: string;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  text,
  fontSize = 32,
  fontFamily = 'monospace',
  color = '#ffffff',
  speed = 2,
  delay = 0,
  cursor = true,
  cursorChar = '|',
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);
  const charsToShow = Math.min(
    Math.floor(adjustedFrame / speed),
    text.length,
  );
  const visibleText = text.slice(0, charsToShow);
  const isComplete = charsToShow >= text.length;

  // Blinking cursor: visible for 50% of each half-second cycle
  const cursorVisible = cursor && (!isComplete || Math.floor(frame / (fps / 2)) % 2 === 0);

  return (
    <div
      style={{
        fontSize,
        fontFamily,
        color,
        whiteSpace: 'pre-wrap',
        ...style,
      }}
      className={className}
    >
      {visibleText}
      {cursorVisible && (
        <span style={{ opacity: cursorVisible ? 1 : 0 }}>{cursorChar}</span>
      )}
    </div>
  );
};
