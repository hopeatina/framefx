import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type StatAnimation = 'count-up' | 'pop' | 'fade';

export type StatHighlight = 'up' | 'down' | 'neutral';

export interface StatProps {
  /** Numeric value to display */
  value: number;
  /** Unit label (e.g., '%', 'M', 'K') */
  unit?: string;
  /** Description label */
  label?: string;
  /** Animation style */
  animation?: StatAnimation;
  /** Directional highlight color */
  highlight?: StatHighlight;
  /** Prefix before the number (e.g., '$', '+') */
  prefix?: string;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

const highlightColors: Record<StatHighlight, string> = {
  up: '#4ade80',
  down: '#f87171',
  neutral: '#ffffff',
};

export const Stat: React.FC<StatProps> = ({
  value,
  unit,
  label,
  animation = 'count-up',
  highlight = 'neutral',
  prefix,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const animDuration = tokens.duration.slow;
  const color = highlightColors[highlight];

  // Animated display value
  let displayValue: number;
  let opacity = 1;
  let scale = 1;

  switch (animation) {
    case 'count-up': {
      const raw = interpolate(frame, [0, animDuration], [0, value], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      displayValue = Math.round(raw);
      opacity = interpolate(frame, [0, 8], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      break;
    }
    case 'pop': {
      displayValue = frame >= 5 ? value : 0;
      opacity = interpolate(frame, [0, 5], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      scale = interpolate(frame, [5, 15], [1.4, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      break;
    }
    case 'fade': {
      displayValue = value;
      opacity = interpolate(frame, [0, tokens.duration.enter], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      break;
    }
    default:
      displayValue = value;
  }

  const labelOpacity = interpolate(
    frame,
    [10, 10 + tokens.duration.enter],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Format large numbers with commas
  const formattedValue = displayValue.toLocaleString('en-US');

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
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 4,
            opacity,
            transform: `scale(${scale})`,
          }}
        >
          {prefix && (
            <span
              style={{
                fontSize: 48,
                fontWeight: 300,
                color,
                fontFamily: 'sans-serif',
              }}
            >
              {prefix}
            </span>
          )}
          <span
            style={{
              fontSize: 80,
              fontWeight: 800,
              color,
              fontFamily: 'sans-serif',
              fontVariantNumeric: 'tabular-nums',
              letterSpacing: -2,
            }}
          >
            {formattedValue}
          </span>
          {unit && (
            <span
              style={{
                fontSize: 36,
                fontWeight: 400,
                color: 'rgba(255,255,255,0.6)',
                fontFamily: 'sans-serif',
                marginLeft: 4,
              }}
            >
              {unit}
            </span>
          )}
        </div>
        {label && (
          <div
            style={{
              fontSize: 18,
              fontWeight: 400,
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
              letterSpacing: 3,
              opacity: labelOpacity,
            }}
          >
            {label}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
