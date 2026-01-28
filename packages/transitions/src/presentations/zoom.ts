import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type ZoomProps = {
  mode?: 'in' | 'out';
};

const ZoomPresentation: React.FC<TransitionPresentationComponentProps<ZoomProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const mode = passedProps.mode ?? 'in';

  let scale: number;
  let opacity: number;

  if (isEntering) {
    scale = mode === 'in'
      ? interpolate(presentationProgress, [0, 1], [0.5, 1])
      : interpolate(presentationProgress, [0, 1], [1.5, 1]);
    opacity = presentationProgress;
  } else {
    scale = mode === 'in'
      ? interpolate(presentationProgress, [0, 1], [1, 1.5])
      : interpolate(presentationProgress, [0, 1], [1, 0.5]);
    opacity = 1 - presentationProgress;
  }

  return React.createElement(
    AbsoluteFill,
    { style: { transform: `scale(${scale})`, opacity } },
    children,
  );
};

export const zoom = (props: ZoomProps = {}): TransitionPresentation<ZoomProps> => ({
  component: ZoomPresentation,
  props: { mode: 'in', ...props },
});
