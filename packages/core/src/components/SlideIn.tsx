import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSlide, type SlideOptions, type SlideDirection } from '../hooks/useSlide';
import { useFade } from '../hooks/useFade';

export interface SlideInProps extends Omit<SlideOptions, 'direction'> {
  /** Whether to also fade in (default: true) */
  fade?: boolean;
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

function createSlideComponent(direction: SlideDirection, displayName: string) {
  const Component: React.FC<SlideInProps> = ({
    fade = true,
    fill = true,
    style,
    className,
    children,
    ...slideOpts
  }) => {
    const { x, y } = useSlide({ direction, ...slideOpts });
    const opacity = fade ? useFade({ duration: slideOpts.duration, delay: slideOpts.delay, ease: slideOpts.ease }) : 1;
    const transforms: string[] = [];
    if (x !== 0 || y !== 0) transforms.push(`translate(${x}px, ${y}px)`);
    const merged: React.CSSProperties = {
      opacity,
      transform: transforms.length > 0 ? transforms.join(' ') : undefined,
      ...style,
    };
    const Wrapper = fill ? AbsoluteFill : 'div';
    return (
      <Wrapper style={merged} className={className}>
        {children}
      </Wrapper>
    );
  };
  Component.displayName = displayName;
  return Component;
}

/** Slides in from below */
export const SlideUp = createSlideComponent('up', 'SlideUp');
/** Slides in from above */
export const SlideDown = createSlideComponent('down', 'SlideDown');
/** Slides in from the right */
export const SlideLeft = createSlideComponent('left', 'SlideLeft');
/** Slides in from the left */
export const SlideRight = createSlideComponent('right', 'SlideRight');

/** Generic directional slide-in */
export const SlideIn: React.FC<SlideInProps & { direction?: SlideDirection }> = ({
  direction = 'up',
  ...props
}) => {
  const Component = {
    up: SlideUp,
    down: SlideDown,
    left: SlideLeft,
    right: SlideRight,
  }[direction];
  return <Component {...props} />;
};
