import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type IrisProps = {
  shape?: 'circle' | 'diamond';
};

const IrisPresentation: React.FC<TransitionPresentationComponentProps<IrisProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';

  if (!isEntering) {
    return React.createElement(AbsoluteFill, null, children);
  }

  const radius = interpolate(presentationProgress, [0, 1], [0, 150]);
  const shape = passedProps.shape ?? 'circle';
  const clipPath =
    shape === 'circle'
      ? `circle(${radius}% at 50% 50%)`
      : `polygon(50% ${50 - radius}%, ${50 + radius}% 50%, 50% ${50 + radius}%, ${50 - radius}% 50%)`;

  return React.createElement(
    AbsoluteFill,
    { style: { clipPath } },
    children,
  );
};

export const iris = (props: IrisProps = {}): TransitionPresentation<IrisProps> => ({
  component: IrisPresentation,
  props: { shape: 'circle', ...props },
});
