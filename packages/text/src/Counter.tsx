import React, { useMemo } from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { useTokens, resolveDuration, resolveEase, bezierToEasing } from '@framefx/core';
import type { DurationToken, EaseToken, CubicBezier } from '@framefx/core';

export type CounterFormat = 'number' | 'currency' | 'percent' | ((value: number) => string);

export interface CounterProps {
  /** Starting value */
  from: number;
  /** Ending value */
  to: number;
  /** Animation duration (token or frame count) */
  duration?: DurationToken | number;
  /** Number formatting mode or custom formatter */
  format?: CounterFormat;
  /** Locale for Intl.NumberFormat */
  locale?: string;
  /** Thousands separator override */
  separator?: string;
  /** Number of decimal places */
  decimals?: number;
  /** Easing function (token or cubic-bezier) */
  ease?: EaseToken | CubicBezier;
  /** Delay before animation starts in frames */
  delay?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

function createFormatter(
  format: CounterFormat,
  locale: string,
  decimals: number,
  separator?: string,
): (value: number) => string {
  if (typeof format === 'function') {
    return format;
  }

  switch (format) {
    case 'currency': {
      const fmt = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      return (v) => {
        const result = fmt.format(v);
        return separator !== undefined
          ? result.replace(/,/g, separator)
          : result;
      };
    }

    case 'percent': {
      const fmt = new Intl.NumberFormat(locale, {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      // Intl.NumberFormat percent expects a fraction (0.5 = 50%)
      // but our counter values are already in the display range,
      // so we divide by 100 for formatting.
      return (v) => {
        const result = fmt.format(v / 100);
        return separator !== undefined
          ? result.replace(/,/g, separator)
          : result;
      };
    }

    case 'number':
    default: {
      const fmt = new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      return (v) => {
        const result = fmt.format(v);
        return separator !== undefined
          ? result.replace(/,/g, separator)
          : result;
      };
    }
  }
}

/**
 * Animated number counter component.
 *
 * Smoothly interpolates between two numeric values over time,
 * with configurable formatting (number, currency, percent, or custom).
 */
export const Counter: React.FC<CounterProps> = ({
  from,
  to,
  duration,
  format = 'number',
  locale = 'en-US',
  separator,
  decimals = 0,
  ease,
  delay = 0,
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const totalDuration = resolveDuration(duration, tokens, 'slow');
  const resolvedEase = resolveEase(ease, tokens, 'easeOut');
  const easingFn = useMemo(() => bezierToEasing(resolvedEase), [resolvedEase]);

  const formatter = useMemo(
    () => createFormatter(format, locale, decimals, separator),
    [format, locale, decimals, separator],
  );

  const progress = interpolate(
    frame,
    [delay, delay + totalDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: easingFn,
    },
  );

  const currentValue = from + (to - from) * progress;
  const displayValue = formatter(currentValue);

  const textStyle: React.CSSProperties = {
    fontVariantNumeric: 'tabular-nums',
    display: 'inline-block',
    ...style,
  };

  return (
    <span style={textStyle} className={className}>
      {displayValue}
    </span>
  );
};
