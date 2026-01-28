import React from 'react';
import { useCurrentFrame } from 'remotion';
import { useTokens } from '@framefx/core';

/** Named intensity levels for glow */
export type GlowIntensity = 'subtle' | 'soft' | 'bright' | 'intense';

export interface GlowProps {
  /** Glow color. Default: 'rgba(255, 255, 255, 0.8)' */
  color?: string;
  /** Glow intensity as a named token or a numeric blur radius in px */
  intensity?: GlowIntensity | number;
  /** Animate a pulsing glow. Default: false */
  animated?: boolean;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Child elements wrapped by the glow */
  children?: React.ReactNode;
}

/**
 * Glow effect wrapper.
 *
 * Applies a `box-shadow` glow around children.
 * Intensity maps to blur-radius values from `tokens.fx.glow`.
 * When `animated` is true the glow pulses using a sine wave.
 */
export const Glow: React.FC<GlowProps> = ({
  color = 'rgba(255, 255, 255, 0.8)',
  intensity = 'soft',
  animated = false,
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  // Resolve intensity to a blur radius in pixels
  const baseRadius =
    typeof intensity === 'number' ? intensity : tokens.fx.glow[intensity];

  // When animated, pulse between 60% and 140% of the base radius
  const pulseMultiplier = animated
    ? 1 + 0.4 * Math.sin((frame / 30) * Math.PI * 2)
    : 1;

  const radius = Math.round(baseRadius * pulseMultiplier);

  return (
    <div
      className={className}
      style={{
        boxShadow: `0 0 ${radius}px ${Math.round(radius * 0.5)}px ${color}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
