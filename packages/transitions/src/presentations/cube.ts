import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type CubeProps = {
  direction?: 'left' | 'right' | 'up' | 'down';
};

const CubePresentation: React.FC<TransitionPresentationComponentProps<CubeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const direction = passedProps.direction ?? 'left';

  const isHorizontal = direction === 'left' || direction === 'right';
  const sign = direction === 'left' || direction === 'up' ? 1 : -1;

  let rotation: number;
  let translate: string;

  if (isHorizontal) {
    rotation = isEntering
      ? interpolate(presentationProgress, [0, 1], [-90 * sign, 0])
      : interpolate(presentationProgress, [0, 1], [0, 90 * sign]);

    const translateZ = `translateZ(-50vw)`;
    const rotateAxis = `rotateY(${rotation}deg)`;
    translate = `perspective(1200px) ${translateZ} ${rotateAxis} translateZ(50vw)`;
  } else {
    rotation = isEntering
      ? interpolate(presentationProgress, [0, 1], [90 * sign, 0])
      : interpolate(presentationProgress, [0, 1], [0, -90 * sign]);

    const translateZ = `translateZ(-50vh)`;
    const rotateAxis = `rotateX(${rotation}deg)`;
    translate = `perspective(1200px) ${translateZ} ${rotateAxis} translateZ(50vh)`;
  }

  const opacity = isEntering
    ? interpolate(presentationProgress, [0, 0.3, 1], [0.4, 1, 1])
    : interpolate(presentationProgress, [0, 0.7, 1], [1, 1, 0.4]);

  const style: React.CSSProperties = {
    transform: translate,
    transformStyle: 'preserve-3d',
    backfaceVisibility: 'hidden',
    opacity,
  };

  return React.createElement(
    AbsoluteFill,
    { style },
    children,
  );
};

export const cube = (props: CubeProps = {}): TransitionPresentation<CubeProps> => ({
  component: CubePresentation,
  props: { direction: 'left', ...props },
});
