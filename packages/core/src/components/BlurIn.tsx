import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useBlur, type BlurOptions } from '../hooks/useBlur';
import { useFade } from '../hooks/useFade';

export interface BlurInProps extends BlurOptions {
  fade?: boolean;
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reveals children by animating blur from blurred to sharp.
 *
 * ```tsx
 * <BlurIn from="soft" duration="normal">
 *   <Content />
 * </BlurIn>
 * ```
 */
export const BlurIn: React.FC<BlurInProps> = ({
  fade = true,
  fill = true,
  style,
  className,
  children,
  ...blurOpts
}) => {
  const blur = useBlur(blurOpts);
  const opacity = fade
    ? useFade({ duration: blurOpts.duration, delay: blurOpts.delay, ease: blurOpts.ease })
    : 1;

  const merged: React.CSSProperties = {
    opacity,
    filter: blur > 0 ? `blur(${blur}px)` : undefined,
    ...style,
  };

  const Wrapper = fill ? AbsoluteFill : 'div';
  return (
    <Wrapper style={merged} className={className}>
      {children}
    </Wrapper>
  );
};
