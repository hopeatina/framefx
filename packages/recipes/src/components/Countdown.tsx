import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export interface CountdownProps {
  from?: number;
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
  style?: React.CSSProperties;
}

export const Countdown: React.FC<CountdownProps> = ({
  from = 3,
  fontSize = 120,
  color = '#ffffff',
  backgroundColor = '#000000',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = from * fps;
  const secondIndex = Math.floor(frame / fps);
  const currentNumber = Math.max(from - secondIndex, 0);
  const frameInSecond = frame % fps;

  const scale = interpolate(frameInSecond, [0, 8], [1.3, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(frameInSecond, [fps - 8, fps], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  if (frame >= totalFrames) return null;

  return (
    <AbsoluteFill style={{
      backgroundColor, justifyContent: 'center', alignItems: 'center', ...style,
    }}>
      <div style={{
        fontSize, fontWeight: 800, color,
        transform: `scale(${scale})`, opacity,
        fontVariantNumeric: 'tabular-nums',
      }}>
        {currentNumber}
      </div>
    </AbsoluteFill>
  );
};
