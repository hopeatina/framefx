import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export interface ChromaticAberrationProps {
  offset?: number; // pixel offset, default 3
  animate?: boolean;
  speed?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const ChromaticAberration: React.FC<ChromaticAberrationProps> = ({
  offset = 3,
  animate = false,
  speed = 0.5,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const currentOffset = animate
    ? offset * (1 + 0.3 * Math.sin(frame * speed * 0.1))
    : offset;

  return (
    <AbsoluteFill style={{ position: 'relative', ...style }}>
      {/* Red channel - shifted left */}
      <AbsoluteFill
        style={{
          transform: `translateX(${-currentOffset}px)`,
          mixBlendMode: 'screen',
          opacity: 0.8,
          filter: 'url(#chromatic-r)',
        }}
      >
        {children}
      </AbsoluteFill>
      {/* Green channel - centered (base) */}
      <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: 0.8 }}>
        {children}
      </AbsoluteFill>
      {/* Blue channel - shifted right */}
      <AbsoluteFill
        style={{
          transform: `translateX(${currentOffset}px)`,
          mixBlendMode: 'screen',
          opacity: 0.8,
          filter: 'url(#chromatic-b)',
        }}
      >
        {children}
      </AbsoluteFill>
      {/* SVG filters for color isolation */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="chromatic-r">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
          </filter>
          <filter id="chromatic-b">
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" />
          </filter>
        </defs>
      </svg>
    </AbsoluteFill>
  );
};
