import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type SlideTransitionProps = {
  direction?: 'left' | 'right' | 'up' | 'down';
};

const SlidePresentation: React.FC<TransitionPresentationComponentProps<SlideTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const direction = passedProps.direction ?? 'left';
  const isEntering = presentationDirection === 'entering';

  let translateX = 0;
  let translateY = 0;

  if (direction === 'left') {
    translateX = isEntering
      ? interpolate(presentationProgress, [0, 1], [100, 0])
      : interpolate(presentationProgress, [0, 1], [0, -100]);
  } else if (direction === 'right') {
    translateX = isEntering
      ? interpolate(presentationProgress, [0, 1], [-100, 0])
      : interpolate(presentationProgress, [0, 1], [0, 100]);
  } else if (direction === 'up') {
    translateY = isEntering
      ? interpolate(presentationProgress, [0, 1], [100, 0])
      : interpolate(presentationProgress, [0, 1], [0, -100]);
  } else {
    translateY = isEntering
      ? interpolate(presentationProgress, [0, 1], [-100, 0])
      : interpolate(presentationProgress, [0, 1], [0, 100]);
  }

  return React.createElement(
    AbsoluteFill,
    { style: { transform: `translate(${translateX}%, ${translateY}%)` } },
    children,
  );
};

export const slideTransition = (props: SlideTransitionProps = {}): TransitionPresentation<SlideTransitionProps> => ({
  component: SlidePresentation,
  props: { direction: 'left', ...props },
});
