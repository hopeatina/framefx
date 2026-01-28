import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  maxValue?: number;
  barHeight?: number;
  gap?: number;
  duration?: number;
  staggerDelay?: number;
  delay?: number;
  labelColor?: string;
  valueColor?: string;
  defaultBarColor?: string;
  style?: React.CSSProperties;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  maxValue,
  barHeight = 32,
  gap = 16,
  duration = 20,
  staggerDelay = 4,
  delay = 0,
  labelColor = '#ffffff',
  valueColor = 'rgba(255,255,255,0.7)',
  defaultBarColor = '#3B82F6',
  style,
}) => {
  const frame = useCurrentFrame();
  const max = maxValue ?? Math.max(...data.map((d) => d.value));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, width: '100%', ...style }}>
      {data.map((item, i) => {
        const itemDelay = delay + i * staggerDelay;
        const width = interpolate(frame, [itemDelay, itemDelay + duration], [0, (item.value / max) * 100], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
        });
        const opacity = interpolate(frame, [itemDelay, itemDelay + 8], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });

        return (
          <div key={i} style={{ opacity }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 14, color: labelColor }}>{item.label}</span>
              <span style={{ fontSize: 14, color: valueColor }}>{item.value}</span>
            </div>
            <div style={{ height: barHeight, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4 }}>
              <div style={{
                height: '100%',
                width: `${width}%`,
                backgroundColor: item.color ?? defaultBarColor,
                borderRadius: 4,
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
