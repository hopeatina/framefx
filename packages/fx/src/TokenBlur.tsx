import React from 'react';
import { useTokens } from '@framefx/core';
import { Blur } from './components/Blur';
import type { BlurProps } from './components/Blur';
import type { BlurToken } from '@framefx/core';

/** Named blur amount levels — matches BlurToken from @framefx/core */
export type BlurAmount = BlurToken;

export interface TokenBlurProps extends Omit<BlurProps, 'radius'> {
  /** Blur radius as a named token or a numeric pixel value */
  radius?: BlurAmount | number;
}

/**
 * Token-aware Blur effect.
 *
 * Resolves named blur tokens from `tokens.fx.blur` to numeric
 * pixel radius values, then delegates to the base `<Blur>`.
 */
export const TokenBlur: React.FC<TokenBlurProps> = ({
  radius = 'medium',
  ...rest
}) => {
  const tokens = useTokens();

  const resolvedRadius =
    typeof radius === 'number'
      ? radius
      : tokens.fx.blur[radius];

  return <Blur radius={resolvedRadius} {...rest} />;
};
