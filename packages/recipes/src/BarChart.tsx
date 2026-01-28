import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';
import type { StaggerToken } from '@framefx/core';

export type BarChartAnimation = 'grow' | 'cascade' | 'pop';

export interface BarChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface BarChartProps {
  /** Data points for each bar */
  data: BarChartDatum[];
  /** Animation style */
  animation?: BarChartAnimation;
  /** Stagger delay between bars (token name or frame count) */
  stagger?: StaggerToken | number;
  /** Bar color(s). Single string applies to all; array maps to each bar. */
  colors?: string | string[];
  /** Show labels below bars */
  showLabels?: boolean;
  /** Show values above bars */
  showValues?: boolean;
  /** Maximum value for scale (defaults to max in data) */
  maxValue?: number;
  /** Width of each bar in pixels */
  barWidth?: number;
  /** Gap between bars in pixels */
  gap?: number;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

const DEFAULT_COLORS = [
  '#60a5fa',
  '#f472b6',
  '#34d399',
  '#fbbf24',
  '#a78bfa',
  '#fb923c',
  '#22d3ee',
  '#e879f9',
];

export const BarChart: React.FC<BarChartProps> = ({
  data,
  animation = 'grow',
  stagger = 'normal',
  colors,
  showLabels = true,
  showValues = true,
  maxValue,
  barWidth = 48,
  gap = 16,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const staggerDelay =
    typeof stagger === 'number' ? stagger : tokens.stagger[stagger];
  const animDuration = tokens.duration.normal;
  const computedMax = maxValue ?? Math.max(...data.map((d) => d.value));
  const chartHeight = 300;

  const getBarColor = (index: number, datum: BarChartDatum): string => {
    if (datum.color) return datum.color;
    if (typeof colors === 'string') return colors;
    if (Array.isArray(colors)) return colors[index % colors.length];
    return DEFAULT_COLORS[index % DEFAULT_COLORS.length];
  };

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
          alignItems: 'flex-end',
          gap,
          height: chartHeight + 60,
        }}
      >
        {data.map((datum, index) => {
          const delay =
            animation === 'cascade' ? index * staggerDelay : 0;
          const barStart = delay;
          const barEnd = delay + animDuration;

          const barHeight = (datum.value / computedMax) * chartHeight;

          let animatedHeight: number;
          let barOpacity = 1;
          let barScale = 1;

          switch (animation) {
            case 'grow':
            case 'cascade': {
              animatedHeight = interpolate(
                frame,
                [barStart, barEnd],
                [0, barHeight],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              break;
            }
            case 'pop': {
              const popDelay = index * staggerDelay;
              barOpacity = interpolate(
                frame,
                [popDelay, popDelay + 5],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              barScale = interpolate(
                frame,
                [popDelay, popDelay + 8, popDelay + 14],
                [0.5, 1.1, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              animatedHeight = barHeight;
              break;
            }
            default:
              animatedHeight = barHeight;
          }

          const valueOpacity = interpolate(
            frame,
            [barEnd, barEnd + 8],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );

          const color = getBarColor(index, datum);

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {showValues && (
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.8)',
                    fontFamily: 'sans-serif',
                    fontVariantNumeric: 'tabular-nums',
                    opacity: valueOpacity,
                  }}
                >
                  {datum.value}
                </div>
              )}
              <div
                style={{
                  width: barWidth,
                  height: animatedHeight,
                  backgroundColor: color,
                  borderRadius: 4,
                  opacity: barOpacity,
                  transform: `scaleY(${barScale})`,
                  transformOrigin: 'bottom',
                }}
              />
              {showLabels && (
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.5)',
                    fontFamily: 'sans-serif',
                    textAlign: 'center',
                    maxWidth: barWidth + gap,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {datum.label}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
