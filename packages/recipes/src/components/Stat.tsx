import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface StatProps {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  delay?: number;
  valueColor?: string;
  labelColor?: string;
  valueFontSize?: number;
  labelFontSize?: number;
  style?: React.CSSProperties;
}

export const Stat: React.FC<StatProps> = ({
  value,
  label,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 30,
  delay = 0,
  valueColor = '#ffffff',
  labelColor = 'rgba(255,255,255,0.7)',
  valueFontSize = 64,
  labelFontSize = 18,
  style,
}) => {
  const frame = useCurrentFrame();

  const animValue = interpolate(frame, [delay, delay + duration], [0, value], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(frame, [delay, delay + 10], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <div style={{ textAlign: 'center', opacity, ...style }}>
      <div style={{
        fontSize: valueFontSize,
        fontWeight: 700,
        color: valueColor,
        fontVariantNumeric: 'tabular-nums',
      }}>
        {prefix}{animValue.toFixed(decimals)}{suffix}
      </div>
      <div style={{ fontSize: labelFontSize, color: labelColor, marginTop: 8 }}>
        {label}
      </div>
    </div>
  );
};
