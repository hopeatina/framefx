import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';

export type LineChartAnimation = 'draw' | 'reveal' | 'fade';

export interface LineChartPoint {
  x: number;
  y: number;
}

export interface LineChartProps {
  /** Data points */
  data: LineChartPoint[];
  /** Animation style */
  animation?: LineChartAnimation;
  /** Animation duration in frames */
  duration?: number;
  /** Show dots at data points */
  showDots?: boolean;
  /** Show filled area under the line */
  showArea?: boolean;
  /** Line color */
  color?: string;
  /** Line stroke width */
  strokeWidth?: number;
  /** Chart width in pixels */
  width?: number;
  /** Chart height in pixels */
  height?: number;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  animation = 'draw',
  duration = 30,
  showDots = true,
  showArea = false,
  color = '#60a5fa',
  strokeWidth = 3,
  width = 600,
  height = 300,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  if (data.length < 2) return null;

  const animDuration = duration ?? tokens.duration.slow;
  const padding = 20;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;

  // Normalize data to chart dimensions
  const xMin = Math.min(...data.map((p) => p.x));
  const xMax = Math.max(...data.map((p) => p.x));
  const yMin = Math.min(...data.map((p) => p.y));
  const yMax = Math.max(...data.map((p) => p.y));
  const xRange = xMax - xMin || 1;
  const yRange = yMax - yMin || 1;

  const points = data.map((p) => ({
    px: padding + ((p.x - xMin) / xRange) * chartW,
    py: padding + chartH - ((p.y - yMin) / yRange) * chartH,
  }));

  const polylinePoints = points.map((p) => `${p.px},${p.py}`).join(' ');

  // Compute total line length for strokeDashoffset animation
  let totalLength = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].px - points[i - 1].px;
    const dy = points[i].py - points[i - 1].py;
    totalLength += Math.sqrt(dx * dx + dy * dy);
  }

  // Area polygon points (line points + bottom corners)
  const areaPoints =
    polylinePoints +
    ` ${points[points.length - 1].px},${padding + chartH} ${points[0].px},${padding + chartH}`;

  let lineOpacity = 1;
  let dashOffset = 0;
  let clipWidth = width;

  switch (animation) {
    case 'draw': {
      const progress = interpolate(frame, [0, animDuration], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      dashOffset = totalLength * (1 - progress);
      break;
    }
    case 'reveal': {
      clipWidth = interpolate(frame, [0, animDuration], [0, width], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      break;
    }
    case 'fade': {
      lineOpacity = interpolate(frame, [0, animDuration], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      break;
    }
  }

  const drawProgress = interpolate(frame, [0, animDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          opacity: lineOpacity,
          overflow: 'visible',
        }}
      >
        <defs>
          <clipPath id="line-chart-reveal">
            <rect x={0} y={0} width={clipWidth} height={height} />
          </clipPath>
        </defs>

        <g clipPath={animation === 'reveal' ? 'url(#line-chart-reveal)' : undefined}>
          {/* Area fill */}
          {showArea && (
            <polygon
              points={areaPoints}
              fill={color}
              opacity={0.15}
            />
          )}

          {/* Line */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={animation === 'draw' ? totalLength : undefined}
            strokeDashoffset={animation === 'draw' ? dashOffset : undefined}
          />

          {/* Dots */}
          {showDots &&
            points.map((p, i) => {
              const dotDelay = (i / (points.length - 1)) * animDuration;
              const dotOpacity = interpolate(
                frame,
                [dotDelay, dotDelay + 5],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );
              const dotScale = interpolate(
                frame,
                [dotDelay, dotDelay + 8],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              );

              return (
                <circle
                  key={i}
                  cx={p.px}
                  cy={p.py}
                  r={5}
                  fill={color}
                  stroke="#ffffff"
                  strokeWidth={2}
                  opacity={dotOpacity}
                  transform={`translate(${p.px}, ${p.py}) scale(${dotScale}) translate(${-p.px}, ${-p.py})`}
                />
              );
            })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
