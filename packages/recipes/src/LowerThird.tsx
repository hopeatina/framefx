import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';
import type { StaggerToken } from '@framefx/core';

export type LowerThirdStyle = 'minimal' | 'broadcast' | 'tech' | 'elegant';

export type LowerThirdPosition = 'bottom-left' | 'bottom-right' | 'bottom-center';

export interface LowerThirdProps {
  /** Primary text line */
  title: string;
  /** Secondary text line */
  subtitle?: string;
  /** Visual style preset */
  style?: LowerThirdStyle;
  /** Screen position */
  position?: LowerThirdPosition;
  /** Total animation duration in frames */
  duration?: number;
  /** Enter animation duration in frames */
  enterAnimation?: number;
  /** Exit animation duration in frames */
  exitAnimation?: number;
  /** Accent color for decorative elements */
  accentColor?: string;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

const positionStyles: Record<LowerThirdPosition, React.CSSProperties> = {
  'bottom-left': {
    bottom: 80,
    left: 60,
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },
  'bottom-right': {
    bottom: 80,
    right: 60,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  'bottom-center': {
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
};

export const LowerThird: React.FC<LowerThirdProps> = ({
  title,
  subtitle,
  style = 'minimal',
  position = 'bottom-left',
  duration = 90,
  enterAnimation = 15,
  exitAnimation = 10,
  accentColor = '#ffffff',
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const enterDur = enterAnimation ?? tokens.duration.enter;
  const exitDur = exitAnimation ?? tokens.duration.exit;
  const exitStart = duration - exitDur;

  // Enter: 0 -> 1 over enterDur frames
  const enterProgress = interpolate(frame, [0, enterDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit: 1 -> 0 over exitDur frames
  const exitProgress = interpolate(frame, [exitStart, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = Math.min(enterProgress, exitProgress);

  const slideX = interpolate(frame, [0, enterDur], [-40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitSlideX = interpolate(frame, [exitStart, duration], [0, -40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = frame < exitStart ? slideX : exitSlideX;

  const renderMinimal = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        transform: `translateX(${translateX}px)`,
        opacity,
      }}
    >
      <div
        style={{
          width: interpolate(enterProgress, [0, 1], [0, 60]),
          height: 2,
          backgroundColor: accentColor,
        }}
      />
      <div
        style={{
          fontSize: 32,
          fontWeight: 600,
          color: '#ffffff',
          fontFamily: 'sans-serif',
          letterSpacing: -0.5,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: 18,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.7)',
            fontFamily: 'sans-serif',
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );

  const renderBroadcast = () => {
    const barWidth = interpolate(enterProgress, [0, 1], [0, 1]);
    const exitBarWidth = interpolate(exitProgress, [1, 0], [1, 0]);
    const currentBarWidth = frame < exitStart ? barWidth : exitBarWidth;

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          opacity,
        }}
      >
        <div
          style={{
            backgroundColor: accentColor,
            padding: '10px 24px',
            transform: `scaleX(${currentBarWidth})`,
            transformOrigin: 'left',
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: '#000000',
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
            }}
          >
            {title}
          </div>
        </div>
        {subtitle && (
          <div
            style={{
              backgroundColor: 'rgba(0,0,0,0.75)',
              padding: '8px 24px',
              transform: `scaleX(${currentBarWidth})`,
              transformOrigin: 'left',
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 400,
                color: '#ffffff',
                fontFamily: 'sans-serif',
              }}
            >
              {subtitle}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderTech = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        transform: `translateX(${translateX}px)`,
        opacity,
        fontFamily: '"Courier New", Courier, monospace',
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: accentColor,
          letterSpacing: 2,
        }}
      >
        {'[ '}{title}{' ]'}
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: 16,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.6)',
            letterSpacing: 1,
          }}
        >
          {'// '}{subtitle}
        </div>
      )}
    </div>
  );

  const renderElegant = () => {
    const fadeIn = interpolate(frame, [0, enterDur * 1.5], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const subtitleDelay = 8;
    const subtitleFade = interpolate(
      frame,
      [subtitleDelay, subtitleDelay + enterDur],
      [0, 1],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
    );

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          opacity: exitProgress,
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 300,
            color: '#ffffff',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontStyle: 'italic',
            opacity: fadeIn,
            letterSpacing: 0.5,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'Georgia, "Times New Roman", serif',
              opacity: subtitleFade,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    );
  };

  const renderers: Record<LowerThirdStyle, () => React.ReactNode> = {
    minimal: renderMinimal,
    broadcast: renderBroadcast,
    tech: renderTech,
    elegant: renderElegant,
  };

  return (
    <AbsoluteFill
      className={className}
      style={{
        display: 'flex',
        ...positionStyles[position],
        pointerEvents: 'none',
        ...customStyle,
      }}
    >
      {renderers[style]()}
    </AbsoluteFill>
  );
};
