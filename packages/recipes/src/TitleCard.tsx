import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type TitleCardStyle = 'cinematic' | 'modern' | 'bold';

export interface TitleCardProps {
  /** Small text above the title */
  kicker?: string;
  /** Main title text */
  title: string;
  /** Secondary text below the title */
  subtitle?: string;
  /** Visual style preset */
  style?: TitleCardStyle;
  /** Background element (image, video, or gradient) */
  background?: React.ReactNode;
  /** Text alignment */
  align?: 'center' | 'left';
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

export const TitleCard: React.FC<TitleCardProps> = ({
  kicker,
  title,
  subtitle,
  style = 'cinematic',
  background,
  align = 'center',
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const renderCinematic = () => {
    const kickerOpacity = interpolate(frame, [10, 25], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titleY = interpolate(frame, [20, 40], [30, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const subtitleOpacity = interpolate(frame, [35, 50], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const lineWidth = interpolate(frame, [15, 35], [0, 120], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          textAlign: 'center',
        }}
      >
        {kicker && (
          <div
            style={{
              fontSize: 18,
              fontWeight: 400,
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: 4,
              opacity: kickerOpacity,
            }}
          >
            {kicker}
          </div>
        )}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#ffffff',
            fontFamily: 'sans-serif',
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            letterSpacing: -1,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: lineWidth,
            height: 2,
            backgroundColor: 'rgba(255,255,255,0.4)',
            margin: '8px auto',
          }}
        />
        {subtitle && (
          <div
            style={{
              fontSize: 24,
              fontWeight: 300,
              color: 'rgba(255,255,255,0.7)',
              fontFamily: 'sans-serif',
              opacity: subtitleOpacity,
              maxWidth: 600,
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    );
  };

  const renderModern = () => {
    const kickerSlide = interpolate(frame, [5, 20], [-20, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const kickerOpacity = interpolate(frame, [5, 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titleSlide = interpolate(frame, [10, 28], [-30, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titleOpacity = interpolate(frame, [10, 28], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const subtitleSlide = interpolate(frame, [18, 34], [-20, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const subtitleOpacity = interpolate(frame, [18, 34], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: align === 'center' ? 'center' : 'flex-start',
          justifyContent: 'center',
          gap: 12,
          padding: '0 80px',
          textAlign: align,
        }}
      >
        {kicker && (
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: 3,
              opacity: kickerOpacity,
              transform: `translateX(${kickerSlide}px)`,
            }}
          >
            {kicker}
          </div>
        )}
        <div
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: '#ffffff',
            fontFamily: 'sans-serif',
            opacity: titleOpacity,
            transform: `translateX(${titleSlide}px)`,
            letterSpacing: -0.5,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 20,
              fontWeight: 400,
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'sans-serif',
              opacity: subtitleOpacity,
              transform: `translateX(${subtitleSlide}px)`,
              lineHeight: 1.5,
              maxWidth: 500,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    );
  };

  const renderBold = () => {
    const scale = interpolate(frame, [0, 15], [1.2, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titleOpacity = interpolate(frame, [0, 12], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const subtitleOpacity = interpolate(frame, [15, 28], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: align === 'center' ? 'center' : 'flex-start',
          justifyContent: 'center',
          gap: 16,
          padding: '0 60px',
          textAlign: align,
        }}
      >
        {kicker && (
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.8)',
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: 6,
              opacity: titleOpacity,
            }}
          >
            {kicker}
          </div>
        )}
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            color: '#ffffff',
            fontFamily: 'sans-serif',
            opacity: titleOpacity,
            transform: `scale(${scale})`,
            letterSpacing: -2,
            lineHeight: 0.95,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: 'rgba(255,255,255,0.7)',
              fontFamily: 'sans-serif',
              opacity: subtitleOpacity,
              letterSpacing: 1,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    );
  };

  const renderers: Record<TitleCardStyle, () => React.ReactNode> = {
    cinematic: renderCinematic,
    modern: renderModern,
    bold: renderBold,
  };

  return (
    <AbsoluteFill
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        backgroundColor: '#000000',
        ...customStyle,
      }}
    >
      {background && (
        <AbsoluteFill>{background}</AbsoluteFill>
      )}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {renderers[style]()}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
