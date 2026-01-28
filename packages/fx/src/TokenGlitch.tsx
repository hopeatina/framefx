import React from 'react';
import { useTokens } from '@framefx/core';
import { Glitch } from './components/Glitch';
import type { GlitchProps } from './components/Glitch';

/** Named intensity levels for glitch */
export type GlitchIntensity = 'subtle' | 'medium' | 'heavy' | 'chaos';

/** Default fallback map (not in core tokens yet) */
const GLITCH_DEFAULTS: Record<GlitchIntensity, { intensity: number; speed: number; slices: number }> = {
  subtle: { intensity: 0.2, speed: 0.5, slices: 3 },
  medium: { intensity: 0.5, speed: 1, slices: 5 },
  heavy: { intensity: 0.8, speed: 1.5, slices: 8 },
  chaos: { intensity: 1, speed: 3, slices: 12 },
};

export interface TokenGlitchProps extends Omit<GlitchProps, 'intensity' | 'speed' | 'slices'> {
  /** Glitch intensity as a named token or a numeric value (0-1) */
  intensity?: GlitchIntensity | number;
  /** Override speed directly */
  speed?: number;
  /** Override slice count directly */
  slices?: number;
}

/**
 * Token-aware Glitch effect.
 *
 * Resolves named intensity tokens to numeric intensity, speed,
 * and slice values, then delegates to the base `<Glitch>`.
 *
 * Currently uses local defaults. When `tokens.fx.glitch` is added
 * to the core token schema, this component will read from there.
 */
export const TokenGlitch: React.FC<TokenGlitchProps> = ({
  intensity = 'medium',
  speed: speedProp,
  slices: slicesProp,
  ...rest
}) => {
  const tokens = useTokens();

  let resolvedIntensity: number;
  let resolvedSpeed: number;
  let resolvedSlices: number;

  if (typeof intensity === 'number') {
    resolvedIntensity = intensity;
    resolvedSpeed = speedProp ?? 1;
    resolvedSlices = slicesProp ?? 5;
  } else {
    const tokenValues =
      (tokens.fx as any)?.glitch?.[intensity] ?? GLITCH_DEFAULTS[intensity];
    resolvedIntensity = tokenValues.intensity;
    resolvedSpeed = speedProp ?? tokenValues.speed;
    resolvedSlices = slicesProp ?? tokenValues.slices;
  }

  return (
    <Glitch
      intensity={resolvedIntensity}
      speed={resolvedSpeed}
      slices={resolvedSlices}
      {...rest}
    />
  );
};
