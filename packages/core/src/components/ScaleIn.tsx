import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useScale, type ScaleOptions } from '../hooks/useScale';
import { useFade } from '../hooks/useFade';

export interface ScaleInProps extends ScaleOptions {
  fade?: boolean;
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

/**
 * Scales children in from a smaller size.
 *
 * ```tsx
 * <ScaleIn from="small" duration="fast">
 *   <Content />
 * </ScaleIn>
 * ```
 */
export const ScaleIn: React.FC<ScaleInProps> = ({
  fade = true,
  fill = true,
  style,
  className,
  children,
  ...scaleOpts
}) => {
  const scale = useScale(scaleOpts);
  const opacity = fade ? useFade({ duration: scaleOpts.duration, delay: scaleOpts.delay, ease: scaleOpts.ease }) : 1;

  const merged: React.CSSProperties = {
    opacity,
    transform: `scale(${scale})`,
    ...style,
  };

  const Wrapper = fill ? AbsoluteFill : 'div';
  return (
    <Wrapper style={merged} className={className}>
      {children}
    </Wrapper>
  );
};

/**
 * Scales children out to a smaller size.
 */
export const ScaleOut: React.FC<ScaleInProps> = ({
  fade = true,
  fill = true,
  style,
  className,
  children,
  from,
  to,
  ...scaleOpts
}) => {
  const scale = useScale({ from: to ?? 1 as any, to: typeof from === 'number' ? from : 0.5, ...scaleOpts });
  const opacity = fade ? useFade({ from: 1, to: 0, duration: scaleOpts.duration, delay: scaleOpts.delay, ease: scaleOpts.ease }) : 1;

  const merged: React.CSSProperties = {
    opacity,
    transform: `scale(${scale})`,
    ...style,
  };

  const Wrapper = fill ? AbsoluteFill : 'div';
  return (
    <Wrapper style={merged} className={className}>
      {children}
    </Wrapper>
  );
};
