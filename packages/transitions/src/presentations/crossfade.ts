import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { interpolate } from 'remotion';

type CrossfadeProps = Record<string, never>;

const CrossfadePresentation: React.FC<TransitionPresentationComponentProps<CrossfadeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === 'entering';
  const opacity = isEntering ? presentationProgress : 1 - presentationProgress;

  return React.createElement(AbsoluteFill, { style: { opacity } }, children);
};

export const crossfade = (): TransitionPresentation<CrossfadeProps> => ({
  component: CrossfadePresentation,
  props: {},
});
