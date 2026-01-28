import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type WipeProps = {
  direction?: 'left' | 'right' | 'up' | 'down';
};

const WipePresentation: React.FC<TransitionPresentationComponentProps<WipeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const direction = passedProps.direction ?? 'left';
  const isEntering = presentationDirection === 'entering';

  if (!isEntering) {
    return React.createElement(AbsoluteFill, null, children);
  }

  const clipPaths: Record<string, string> = {
    left: `inset(0 ${interpolate(presentationProgress, [0, 1], [100, 0])}% 0 0)`,
    right: `inset(0 0 0 ${interpolate(presentationProgress, [0, 1], [100, 0])}%)`,
    up: `inset(0 0 ${interpolate(presentationProgress, [0, 1], [100, 0])}% 0)`,
    down: `inset(${interpolate(presentationProgress, [0, 1], [100, 0])}% 0 0 0)`,
  };

  return React.createElement(
    AbsoluteFill,
    { style: { clipPath: clipPaths[direction] } },
    children,
  );
};

export const wipe = (props: WipeProps = {}): TransitionPresentation<WipeProps> => ({
  component: WipePresentation,
  props: { direction: 'left', ...props },
});
