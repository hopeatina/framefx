import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type QuoteStyle = 'elegant' | 'modern' | 'minimal';

export interface QuoteProps {
  /** Quote text */
  text: string;
  /** Attribution or author name */
  attribution?: string;
  /** Visual style preset */
  style?: QuoteStyle;
  /** Show decorative quote marks */
  quoteMarks?: boolean;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

export const Quote: React.FC<QuoteProps> = ({
  text,
  attribution,
  style = 'elegant',
  quoteMarks = true,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const quoteOpacity = interpolate(frame, [0, tokens.duration.enter], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textOpacity = interpolate(
    frame,
    [8, 8 + tokens.duration.enter],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const attrOpacity = interpolate(
    frame,
    [20, 20 + tokens.duration.enter],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const styleMap: Record<QuoteStyle, {
    fontFamily: string;
    fontSize: number;
    fontWeight: number;
    fontStyle?: string;
    quoteSize: number;
    quoteColor: string;
    textColor: string;
    attrColor: string;
    lineColor?: string;
  }> = {
    elegant: {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: 36,
      fontWeight: 300,
      fontStyle: 'italic',
      quoteSize: 120,
      quoteColor: 'rgba(255,255,255,0.15)',
      textColor: '#ffffff',
      attrColor: 'rgba(255,255,255,0.5)',
    },
    modern: {
      fontFamily: 'sans-serif',
      fontSize: 32,
      fontWeight: 500,
      quoteSize: 80,
      quoteColor: 'rgba(255,255,255,0.2)',
      textColor: '#ffffff',
      attrColor: 'rgba(255,255,255,0.6)',
      lineColor: 'rgba(255,255,255,0.3)',
    },
    minimal: {
      fontFamily: 'sans-serif',
      fontSize: 28,
      fontWeight: 400,
      quoteSize: 60,
      quoteColor: 'rgba(255,255,255,0.1)',
      textColor: 'rgba(255,255,255,0.9)',
      attrColor: 'rgba(255,255,255,0.4)',
    },
  };

  const s = styleMap[style];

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
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: 800,
          padding: '0 60px',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        {quoteMarks && (
          <div
            style={{
              fontSize: s.quoteSize,
              fontFamily: 'Georgia, serif',
              color: s.quoteColor,
              lineHeight: 0.8,
              opacity: quoteOpacity,
              userSelect: 'none',
              marginBottom: -20,
            }}
          >
            {'\u201C'}
          </div>
        )}
        <div
          style={{
            fontSize: s.fontSize,
            fontWeight: s.fontWeight,
            fontStyle: s.fontStyle,
            color: s.textColor,
            fontFamily: s.fontFamily,
            opacity: textOpacity,
            lineHeight: 1.5,
          }}
        >
          {text}
        </div>
        {quoteMarks && (
          <div
            style={{
              fontSize: s.quoteSize,
              fontFamily: 'Georgia, serif',
              color: s.quoteColor,
              lineHeight: 0.5,
              opacity: quoteOpacity,
              userSelect: 'none',
              marginTop: -10,
              transform: 'rotate(180deg)',
            }}
          >
            {'\u201C'}
          </div>
        )}
        {s.lineColor && (
          <div
            style={{
              width: 40,
              height: 2,
              backgroundColor: s.lineColor,
              margin: '20px auto',
              opacity: attrOpacity,
            }}
          />
        )}
        {attribution && (
          <div
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: s.attrColor,
              fontFamily: s.fontFamily,
              opacity: attrOpacity,
              marginTop: s.lineColor ? 0 : 20,
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            {'\u2014 '}{attribution}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
