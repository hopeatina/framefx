import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export interface ProgressBarProps {
  /** Override progress (0-1). If not provided, auto-calculates from video timeline. */
  progress?: number;
  height?: number;
  color?: string;
  backgroundColor?: string;
  position?: 'top' | 'bottom';
  style?: React.CSSProperties;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress: progressProp,
  height = 4,
  color = '#3B82F6',
  backgroundColor = 'rgba(255, 255, 255, 0.1)',
  position = 'bottom',
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = progressProp ?? interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        [position]: 0,
        height,
        backgroundColor,
        ...style,
      }}>
        <div style={{
          width: `${progress * 100}%`,
          height: '100%',
          backgroundColor: color,
          transition: 'none',
        }} />
      </div>
    </AbsoluteFill>
  );
};
