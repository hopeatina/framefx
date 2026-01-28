import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type MorphProps = {
  type?: 'circle' | 'rectangle' | 'diamond';
};

const getClipPath = (type: 'circle' | 'rectangle' | 'diamond', progress: number): string => {
  switch (type) {
    case 'circle': {
      const radius = interpolate(progress, [0, 1], [0, 75]);
      return `circle(${radius}% at 50% 50%)`;
    }
    case 'rectangle': {
      const inset = interpolate(progress, [0, 1], [50, 0]);
      return `inset(${inset}% ${inset}% ${inset}% ${inset}%)`;
    }
    case 'diamond': {
      const size = interpolate(progress, [0, 1], [0, 70]);
      return `polygon(50% ${50 - size}%, ${50 + size}% 50%, 50% ${50 + size}%, ${50 - size}% 50%)`;
    }
    default:
      return 'none';
  }
};

const MorphPresentation: React.FC<TransitionPresentationComponentProps<MorphProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const type = passedProps.type ?? 'circle';

  if (!isEntering) {
    return React.createElement(AbsoluteFill, null, children);
  }

  const clipPath = getClipPath(type, presentationProgress);

  return React.createElement(
    AbsoluteFill,
    { style: { clipPath } },
    children,
  );
};

export const morph = (props: MorphProps = {}): TransitionPresentation<MorphProps> => ({
  component: MorphPresentation,
  props: { type: 'circle', ...props },
});
