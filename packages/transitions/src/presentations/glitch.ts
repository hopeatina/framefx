import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

export type GlitchProps = {
  intensity?: number;
  slices?: number;
};

const seededRandom = (seed: number): number => {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
};

const GlitchPresentation: React.FC<TransitionPresentationComponentProps<GlitchProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const intensity = passedProps.intensity ?? 1;
  const slices = passedProps.slices ?? 5;

  if (!isEntering) {
    return React.createElement(AbsoluteFill, null, children);
  }

  // Glitch intensity peaks at middle of transition then resolves
  const glitchAmount = interpolate(
    presentationProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0],
  );

  // Overall reveal progress
  const revealProgress = interpolate(presentationProgress, [0, 1], [0, 1]);

  const sliceElements: React.ReactElement[] = [];

  for (let i = 0; i < slices; i++) {
    const sliceTop = (100 / slices) * i;
    const sliceBottom = 100 - (100 / slices) * (i + 1);

    // Deterministic pseudo-random offset per slice based on progress
    const progressStep = Math.floor(presentationProgress * 10);
    const seed = i * 17 + progressStep * 31;
    const randomOffset = (seededRandom(seed) - 0.5) * 2;
    const offsetX = randomOffset * 30 * intensity * glitchAmount;

    // Color channel separation
    const channelOffset = intensity * glitchAmount * 4;

    const sliceStyle: React.CSSProperties = {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      clipPath: `inset(${sliceTop}% 0 ${sliceBottom}% 0)`,
      transform: `translateX(${offsetX}px)`,
      filter: glitchAmount > 0.1
        ? `drop-shadow(${channelOffset}px 0 0 rgba(255,0,0,${0.3 * glitchAmount})) drop-shadow(${-channelOffset}px 0 0 rgba(0,255,255,${0.3 * glitchAmount}))`
        : 'none',
    };

    sliceElements.push(
      React.createElement(
        AbsoluteFill,
        { key: `glitch-slice-${i}`, style: sliceStyle },
        children,
      ),
    );
  }

  const containerStyle: React.CSSProperties = {
    opacity: interpolate(revealProgress, [0, 0.15, 1], [0, 1, 1]),
  };

  return React.createElement(AbsoluteFill, { style: containerStyle }, ...sliceElements);
};

export const glitch = (props: GlitchProps = {}): TransitionPresentation<GlitchProps> => ({
  component: GlitchPresentation,
  props: { intensity: 1, slices: 5, ...props },
});
