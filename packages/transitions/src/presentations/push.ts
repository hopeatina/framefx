import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type PushProps = {
  direction?: 'left' | 'right' | 'up' | 'down';
};

const PushPresentation: React.FC<TransitionPresentationComponentProps<PushProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const direction = passedProps.direction ?? 'left';
  const isEntering = presentationDirection === 'entering';

  const offsets: Record<string, [number, number]> = {
    left: isEntering ? [100, 0] : [0, -30],
    right: isEntering ? [-100, 0] : [0, 30],
    up: isEntering ? [100, 0] : [0, -30],
    down: isEntering ? [-100, 0] : [0, 30],
  };

  const [from, to] = offsets[direction];
  const isHorizontal = direction === 'left' || direction === 'right';
  const value = interpolate(presentationProgress, [0, 1], [from, to]);

  const transform = isHorizontal ? `translateX(${value}%)` : `translateY(${value}%)`;

  return React.createElement(AbsoluteFill, { style: { transform } }, children);
};

export const push = (props: PushProps = {}): TransitionPresentation<PushProps> => ({
  component: PushPresentation,
  props: { direction: 'left', ...props },
});
