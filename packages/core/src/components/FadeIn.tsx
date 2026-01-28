import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFade, type FadeOptions } from '../hooks/useFade';

export interface FadeInProps extends FadeOptions {
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

/**
 * Fades children in from transparent to opaque.
 *
 * ```tsx
 * <FadeIn duration="fast">
 *   <Content />
 * </FadeIn>
 * ```
 */
export const FadeIn: React.FC<FadeInProps> = ({
  fill = true,
  style,
  className,
  children,
  ...fadeOpts
}) => {
  const opacity = useFade({ from: 0, to: 1, ...fadeOpts });
  const merged = { opacity, ...style };
  const Wrapper = fill ? AbsoluteFill : 'div';
  return (
    <Wrapper style={merged} className={className}>
      {children}
    </Wrapper>
  );
};

export interface FadeOutProps extends FadeOptions {
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

/**
 * Fades children out from opaque to transparent.
 */
export const FadeOut: React.FC<FadeOutProps> = ({
  fill = true,
  style,
  className,
  children,
  ...fadeOpts
}) => {
  const opacity = useFade({ from: 1, to: 0, ...fadeOpts });
  const merged = { opacity, ...style };
  const Wrapper = fill ? AbsoluteFill : 'div';
  return (
    <Wrapper style={merged} className={className}>
      {children}
    </Wrapper>
  );
};
