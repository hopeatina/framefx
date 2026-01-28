import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type LogoRevealStyle = 'fade' | 'scale' | 'blur' | 'draw' | 'glitch';

export interface LogoRevealProps {
  /** Logo element (img, svg, or any React node) */
  logo: React.ReactNode;
  /** Visual reveal style */
  style?: LogoRevealStyle;
  /** Tagline text shown below the logo */
  tagline?: string;
  /** Animation duration in frames */
  duration?: number;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

export const LogoReveal: React.FC<LogoRevealProps> = ({
  logo,
  style = 'fade',
  tagline,
  duration = 30,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const animDuration = duration ?? tokens.duration.slow;

  let logoOpacity = 1;
  let logoTransform = '';
  let logoFilter = '';

  switch (style) {
    case 'fade': {
      logoOpacity = interpolate(frame, [0, animDuration], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      break;
    }
    case 'scale': {
      logoOpacity = interpolate(frame, [0, animDuration * 0.6], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const scaleVal = interpolate(frame, [0, animDuration], [0.3, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      logoTransform = `scale(${scaleVal})`;
      break;
    }
    case 'blur': {
      logoOpacity = interpolate(frame, [0, animDuration * 0.7], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const blurVal = interpolate(frame, [0, animDuration], [20, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      logoFilter = `blur(${blurVal}px)`;
      break;
    }
    case 'draw': {
      // Simulate a draw-in effect via clip-path reveal
      const reveal = interpolate(frame, [0, animDuration], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      logoOpacity = 1;
      logoTransform = '';
      logoFilter = '';
      // We use a clip-path inset to reveal from left to right
      const clipPath = `inset(0 ${100 - reveal}% 0 0)`;
      logoTransform = ''; // no transform
      // We'll store clipPath via a wrapper below
      return (
        <AbsoluteFill
          className={className}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            ...customStyle,
          }}
        >
          <div style={{ clipPath }}>{logo}</div>
          {tagline && (
            <div
              style={{
                fontSize: 20,
                fontWeight: 400,
                color: 'rgba(255,255,255,0.6)',
                fontFamily: 'sans-serif',
                letterSpacing: 3,
                textTransform: 'uppercase',
                opacity: interpolate(
                  frame,
                  [animDuration * 0.7, animDuration],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                ),
              }}
            >
              {tagline}
            </div>
          )}
        </AbsoluteFill>
      );
    }
    case 'glitch': {
      // Glitch effect: random offset and color channel separation
      const glitchIntensity = interpolate(
        frame,
        [0, animDuration * 0.6, animDuration],
        [15, 3, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      );
      const offsetX =
        Math.sin(frame * 7.3) * glitchIntensity;
      const offsetY =
        Math.cos(frame * 5.1) * glitchIntensity * 0.5;
      logoOpacity = interpolate(frame, [0, animDuration * 0.3], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      logoTransform = `translate(${offsetX}px, ${offsetY}px)`;
      break;
    }
  }

  const taglineOpacity = interpolate(
    frame,
    [animDuration * 0.6, animDuration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        ...customStyle,
      }}
    >
      <div
        style={{
          opacity: logoOpacity,
          transform: logoTransform || undefined,
          filter: logoFilter || undefined,
        }}
      >
        {logo}
      </div>
      {tagline && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.6)',
            fontFamily: 'sans-serif',
            letterSpacing: 3,
            textTransform: 'uppercase',
            opacity: taglineOpacity,
          }}
        >
          {tagline}
        </div>
      )}
    </AbsoluteFill>
  );
};
