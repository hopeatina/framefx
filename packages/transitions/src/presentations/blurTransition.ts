import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type BlurTransitionProps = {
  maxBlur?: number;
};

const BlurPresentation: React.FC<TransitionPresentationComponentProps<BlurTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const maxBlur = passedProps.maxBlur ?? 20;

  const blur = isEntering
    ? interpolate(presentationProgress, [0, 1], [maxBlur, 0])
    : interpolate(presentationProgress, [0, 1], [0, maxBlur]);

  const opacity = isEntering ? presentationProgress : 1 - presentationProgress;

  return React.createElement(
    AbsoluteFill,
    { style: { filter: blur > 0.1 ? `blur(${blur}px)` : undefined, opacity } },
    children,
  );
};

export const blurTransition = (props: BlurTransitionProps = {}): TransitionPresentation<BlurTransitionProps> => ({
  component: BlurPresentation,
  props: { maxBlur: 20, ...props },
});
