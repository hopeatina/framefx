import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type FlipProps = {
  axis?: 'x' | 'y';
};

const FlipPresentation: React.FC<TransitionPresentationComponentProps<FlipProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const axis = passedProps.axis ?? 'y';

  const rotation = isEntering
    ? interpolate(presentationProgress, [0, 1], [-90, 0])
    : interpolate(presentationProgress, [0, 1], [0, 90]);

  const transform = axis === 'y' ? `rotateY(${rotation}deg)` : `rotateX(${rotation}deg)`;
  const opacity = isEntering
    ? interpolate(presentationProgress, [0, 0.5, 1], [0, 0, 1])
    : interpolate(presentationProgress, [0, 0.5, 1], [1, 0, 0]);

  return React.createElement(
    AbsoluteFill,
    { style: { transform, opacity, backfaceVisibility: 'hidden' } },
    children,
  );
};

export const flip = (props: FlipProps = {}): TransitionPresentation<FlipProps> => ({
  component: FlipPresentation,
  props: { axis: 'y', ...props },
});
