import React from 'react';
import { useTokens } from '@framefx/core';
import { Glow } from './components/Glow';
import type { GlowProps } from './components/Glow';

/** Named intensity levels for glow — matches tokens.fx.glow keys */
export type GlowIntensity = 'subtle' | 'soft' | 'bright' | 'intense';

/** Default opacity map for each glow intensity */
const GLOW_OPACITY: Record<GlowIntensity, number> = {
  subtle: 0.25,
  soft: 0.4,
  bright: 0.6,
  intense: 0.8,
};

export interface TokenGlowProps extends Omit<GlowProps, 'intensity' | 'opacity'> {
  /** Glow intensity as a named token or a numeric blur radius */
  intensity?: GlowIntensity | number;
  /** Override opacity directly (0-1) */
  opacity?: number;
}

/**
 * Token-aware Glow effect.
 *
 * Resolves named intensity tokens from `tokens.fx.glow` to numeric
 * blur radius values, then delegates to the base `<Glow>`.
 * The token value is used as the blur radius; opacity is derived
 * from a proportional default unless explicitly overridden.
 */
export const TokenGlow: React.FC<TokenGlowProps> = ({
  intensity = 'soft',
  opacity: opacityProp,
  ...rest
}) => {
  const tokens = useTokens();

  let resolvedRadius: number;
  let resolvedOpacity: number;

  if (typeof intensity === 'number') {
    resolvedRadius = intensity;
    resolvedOpacity = opacityProp ?? 0.5;
  } else {
    resolvedRadius = tokens.fx.glow[intensity];
    resolvedOpacity = opacityProp ?? GLOW_OPACITY[intensity];
  }

  return <Glow intensity={resolvedRadius} opacity={resolvedOpacity} {...rest} />;
};
