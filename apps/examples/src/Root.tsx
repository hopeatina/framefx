import React from 'react';
import { Composition } from 'remotion';
import { BasicMotion } from './compositions/BasicMotion';
import { TransitionShowcase } from './compositions/TransitionShowcase';
import { TextAnimations } from './compositions/TextAnimations';
import { DataViz } from './compositions/DataViz';
import { VisualEffects } from './compositions/VisualEffects';
import { LayoutDemo } from './compositions/LayoutDemo';
import { StudioIntegration } from './compositions/StudioIntegration';

/**
 * Root component that registers all FrameFX example compositions.
 *
 * Each composition demonstrates a different package or feature set.
 * All compositions use 1920x1080 at 30fps for consistency.
 */

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BasicMotion"
        component={BasicMotion}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TransitionShowcase"
        component={TransitionShowcase}
        durationInFrames={15 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TextAnimations"
        component={TextAnimations}
        durationInFrames={12 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DataViz"
        component={DataViz}
        durationInFrames={12 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VisualEffects"
        component={VisualEffects}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LayoutDemo"
        component={LayoutDemo}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StudioIntegration"
        component={StudioIntegration}
        durationInFrames={8 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
