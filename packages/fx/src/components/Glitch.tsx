import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, random } from 'remotion';

export interface GlitchProps {
  intensity?: number;
  speed?: number;
  colorShift?: boolean;
  slices?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const Glitch: React.FC<GlitchProps> = ({
  intensity = 0.5,
  speed = 1,
  colorShift = true,
  slices = 5,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame * speed);

  const isGlitching = random(`glitch-active-${seed}`) < intensity * 0.3;

  const sliceStyles = useMemo(() => {
    if (!isGlitching) return [];
    return Array.from({ length: slices }, (_, i) => {
      const top = random(`slice-top-${seed}-${i}`) * 100;
      const height = random(`slice-height-${seed}-${i}`) * 15 + 2;
      const translateX = (random(`slice-tx-${seed}-${i}`) - 0.5) * 40 * intensity;
      return { top: `${top}%`, height: `${height}%`, transform: `translateX(${translateX}px)` };
    });
  }, [isGlitching, seed, slices, intensity]);

  const rgbShift = isGlitching && colorShift ? intensity * 5 : 0;

  return (
    <AbsoluteFill style={style}>
      <AbsoluteFill
        style={{
          ...(rgbShift > 0
            ? {
                textShadow: `${rgbShift}px 0 rgba(255,0,0,0.5), ${-rgbShift}px 0 rgba(0,255,255,0.5)`,
                filter: `drop-shadow(${rgbShift}px 0 rgba(255,0,0,0.3)) drop-shadow(${-rgbShift}px 0 rgba(0,255,255,0.3))`,
              }
            : {}),
        }}
      >
        {children}
      </AbsoluteFill>
      {sliceStyles.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: s.top,
            height: s.height,
            transform: s.transform,
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          {children}
        </div>
      ))}
    </AbsoluteFill>
  );
};
