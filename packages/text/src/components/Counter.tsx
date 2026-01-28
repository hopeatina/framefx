import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  delay?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  format?: (value: number) => string;
  style?: React.CSSProperties;
  className?: string;
}

export const Counter: React.FC<CounterProps> = ({
  from = 0,
  to,
  duration = 30,
  delay = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  fontSize = 64,
  fontWeight = 700,
  fontFamily,
  color = '#ffffff',
  format,
  style,
  className,
}) => {
  const frame = useCurrentFrame();

  const value = interpolate(
    frame,
    [delay, delay + duration],
    [from, to],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) },
  );

  const display = format
    ? format(value)
    : `${prefix}${value.toFixed(decimals)}${suffix}`;

  return (
    <div
      style={{
        fontSize,
        fontWeight,
        fontFamily,
        color,
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
      className={className}
    >
      {display}
    </div>
  );
};
