import React from 'react';
import { useTokens } from '@framefx/core';
import { Gradient } from './components/Gradient';
import type { GradientProps } from './components/Gradient';

/** Named animation speed presets for gradient */
export type GradientSpeed = 'static' | 'slow' | 'medium' | 'fast';

/** Default fallback speed map (not in core tokens yet) */
const GRADIENT_SPEED_DEFAULTS: Record<GradientSpeed, number> = {
  static: 0,
  slow: 0.3,
  medium: 1,
  fast: 3,
};

export interface TokenGradientProps extends Omit<GradientProps, 'speed' | 'animate'> {
  /** Gradient animation speed as a named token or a numeric value */
  speed?: GradientSpeed | number;
}

/**
 * Token-aware Gradient effect.
 *
 * Resolves named speed tokens to numeric speed values.
 * When set to 'static' (or 0), animation is disabled.
 * Delegates to the base `<Gradient>`.
 *
 * Currently uses local defaults. When `tokens.fx.gradient` is added
 * to the core token schema, this component will read from there.
 */
export const TokenGradient: React.FC<TokenGradientProps> = ({
  speed = 'medium',
  ...rest
}) => {
  const tokens = useTokens();

  let resolvedSpeed: number;

  if (typeof speed === 'number') {
    resolvedSpeed = speed;
  } else {
    resolvedSpeed =
      (tokens.fx as any)?.gradient?.[speed] ?? GRADIENT_SPEED_DEFAULTS[speed];
  }

  const animate = resolvedSpeed > 0;

  return <Gradient speed={resolvedSpeed} animate={animate} {...rest} />;
};
