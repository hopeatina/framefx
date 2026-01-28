import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type CTAStyle = 'pulse' | 'glow' | 'shake' | 'bounce';

export interface CTAProps {
  /** Call to action text */
  text: string;
  /** Animation style for the CTA */
  style?: CTAStyle;
  /** Whether to visually highlight the CTA */
  highlight?: boolean;
  /** Show an arrow indicator */
  arrow?: boolean;
  /** Accent color */
  color?: string;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

export const CTA: React.FC<CTAProps> = ({
  text,
  style = 'pulse',
  highlight = false,
  arrow = false,
  color = '#ffffff',
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  // Entry animation
  const entryOpacity = interpolate(frame, [0, tokens.duration.enter], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entrySlideY = interpolate(frame, [0, tokens.duration.enter], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Looping animations (start after entry completes)
  const loopFrame = Math.max(0, frame - tokens.duration.enter);
  const loopCycle = 30; // frames per loop cycle

  let animTransform = '';
  let animBoxShadow = 'none';

  switch (style) {
    case 'pulse': {
      const pulseScale = interpolate(
        loopFrame % loopCycle,
        [0, loopCycle / 2, loopCycle],
        [1, 1.05, 1],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      );
      animTransform = `scale(${pulseScale})`;
      break;
    }
    case 'glow': {
      const glowIntensity = interpolate(
        loopFrame % loopCycle,
        [0, loopCycle / 2, loopCycle],
        [0, 20, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      );
      animBoxShadow = `0 0 ${glowIntensity}px ${color}`;
      break;
    }
    case 'shake': {
      const shakeX = interpolate(
        loopFrame % 8,
        [0, 2, 4, 6, 8],
        [0, -3, 3, -2, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      );
      animTransform = `translateX(${shakeX}px)`;
      break;
    }
    case 'bounce': {
      const bounceY = interpolate(
        loopFrame % loopCycle,
        [0, loopCycle * 0.4, loopCycle * 0.5, loopCycle * 0.6, loopCycle],
        [0, 0, -12, 0, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      );
      animTransform = `translateY(${bounceY}px)`;
      break;
    }
  }

  // Arrow animation
  const arrowSlide = interpolate(
    loopFrame % loopCycle,
    [0, loopCycle / 2, loopCycle],
    [0, 6, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...customStyle,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          opacity: entryOpacity,
          transform: `translateY(${entrySlideY}px) ${animTransform}`,
          boxShadow: animBoxShadow,
          padding: highlight ? '16px 40px' : '8px 0',
          backgroundColor: highlight ? color : 'transparent',
          borderRadius: highlight ? 8 : 0,
          border: highlight ? 'none' : `2px solid ${color}`,
          borderWidth: highlight ? 0 : 2,
        }}
      >
        <span
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: highlight ? '#000000' : color,
            fontFamily: 'sans-serif',
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          {text}
        </span>
        {arrow && (
          <span
            style={{
              fontSize: 28,
              color: highlight ? '#000000' : color,
              transform: `translateX(${arrowSlide}px)`,
              display: 'inline-block',
            }}
          >
            {'\u2192'}
          </span>
        )}
      </div>
    </AbsoluteFill>
  );
};
