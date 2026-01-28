import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type PieChartAnimation = 'expand' | 'cascade' | 'pop';

export interface PieChartDatum {
  label: string;
  value: number;
  color: string;
}

export interface PieChartProps {
  /** Data slices */
  data: PieChartDatum[];
  /** Animation style */
  animation?: PieChartAnimation;
  /** Render as donut chart */
  donut?: boolean;
  /** Donut hole width as ratio (0-1, where 1 = thinnest ring) */
  donutWidth?: number;
  /** Chart size in pixels */
  size?: number;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

export const PieChart: React.FC<PieChartProps> = ({
  data,
  animation = 'expand',
  donut = false,
  donutWidth = 0.6,
  size = 300,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const animDuration = tokens.duration.slow;
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0) return null;

  const center = size / 2;
  const outerRadius = size / 2 - 10;
  const innerRadius = donut ? outerRadius * donutWidth : 0;
  const strokeRadius = (outerRadius + innerRadius) / 2;
  const strokeThickness = outerRadius - innerRadius;
  const circumference = 2 * Math.PI * strokeRadius;

  // Build segments with cumulative offsets
  interface Segment {
    datum: PieChartDatum;
    fraction: number;
    dashLength: number;
    offset: number;
    index: number;
  }

  let cumulativeOffset = 0;
  const segments: Segment[] = data.map((datum, index) => {
    const fraction = datum.value / total;
    const dashLength = fraction * circumference;
    const segment: Segment = {
      datum,
      fraction,
      dashLength,
      offset: cumulativeOffset,
      index,
    };
    cumulativeOffset += dashLength;
    return segment;
  });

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
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          // Rotate -90deg so segments start from top
          transform: 'rotate(-90deg)',
        }}
      >
        {segments.map((seg) => {
          let segOpacity = 1;
          let animatedDashLength = seg.dashLength;

          switch (animation) {
            case 'expand': {
              const progress = interpolate(
                frame,
                [0, animDuration],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              animatedDashLength = seg.dashLength * progress;
              break;
            }
            case 'cascade': {
              const segDelay = seg.index * tokens.stagger.normal;
              const segProgress = interpolate(
                frame,
                [segDelay, segDelay + animDuration * 0.6],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              animatedDashLength = seg.dashLength * segProgress;
              break;
            }
            case 'pop': {
              const popDelay = seg.index * tokens.stagger.normal;
              segOpacity = interpolate(
                frame,
                [popDelay, popDelay + 8],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              break;
            }
          }

          // Small gap between segments for visual clarity
          const gapSize = data.length > 1 ? 2 : 0;
          const effectiveDash = Math.max(0, animatedDashLength - gapSize);

          return (
            <circle
              key={seg.index}
              cx={center}
              cy={center}
              r={strokeRadius}
              fill="none"
              stroke={seg.datum.color}
              strokeWidth={strokeThickness}
              strokeDasharray={`${effectiveDash} ${circumference - effectiveDash}`}
              strokeDashoffset={-seg.offset}
              strokeLinecap="butt"
              opacity={segOpacity}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
