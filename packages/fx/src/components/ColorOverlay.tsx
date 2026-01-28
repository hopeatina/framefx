import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export interface ColorOverlayProps {
  color?: string;
  opacity?: number;
  blendMode?: React.CSSProperties['mixBlendMode'];
  animate?: boolean;
  fadeIn?: number; // frames to fade in
  style?: React.CSSProperties;
}

export const ColorOverlay: React.FC<ColorOverlayProps> = ({
  color = 'rgba(0, 0, 0, 0.5)',
  opacity = 1,
  blendMode = 'normal',
  animate = false,
  fadeIn = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const animatedOpacity = fadeIn > 0
    ? interpolate(frame, [0, fadeIn], [0, opacity], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : opacity;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity: animatedOpacity,
        mixBlendMode: blendMode,
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
};
