import React from 'react';
import { useTokens } from '@framefx/core';
import { Vignette } from './components/Vignette';
import type { VignetteProps } from './components/Vignette';

/** Named intensity levels for vignette */
export type VignetteIntensity = 'subtle' | 'medium' | 'strong' | 'cinematic';

/** Default fallback intensity map (not in core tokens yet) */
const VIGNETTE_DEFAULTS: Record<VignetteIntensity, number> = {
  subtle: 0.25,
  medium: 0.5,
  strong: 0.75,
  cinematic: 0.9,
};

export interface TokenVignetteProps extends Omit<VignetteProps, 'intensity'> {
  /** Vignette intensity as a named token or a numeric opacity (0-1) */
  intensity?: VignetteIntensity | number;
}

/**
 * Token-aware Vignette effect.
 *
 * Resolves named intensity tokens to numeric opacity values,
 * then delegates to the base `<Vignette>`.
 *
 * Currently uses local defaults. When `tokens.fx.vignette` is added
 * to the core token schema, this component will read from there.
 */
export const TokenVignette: React.FC<TokenVignetteProps> = ({
  intensity = 'medium',
  ...rest
}) => {
  const tokens = useTokens();

  const resolvedIntensity =
    typeof intensity === 'number'
      ? intensity
      : ((tokens.fx as any)?.vignette?.[intensity] ?? VIGNETTE_DEFAULTS[intensity]);

  return <Vignette intensity={resolvedIntensity} {...rest} />;
};
