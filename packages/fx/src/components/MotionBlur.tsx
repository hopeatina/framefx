import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface MotionBlurProps {
  amount?: number;
  angle?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const MotionBlur: React.FC<MotionBlurProps> = ({
  amount = 8,
  angle = 0,
  style,
  children,
}) => {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * amount;
  const y = Math.sin(rad) * amount;

  return (
    <AbsoluteFill style={style}>
      <AbsoluteFill style={{ filter: amount > 0 ? `blur(${amount * 0.3}px)` : undefined }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: 0.3,
          transform: `translate(${x}px, ${y}px)`,
          filter: amount > 0 ? `blur(${amount * 0.5}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
