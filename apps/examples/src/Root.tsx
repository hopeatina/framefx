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
const SCENE = 90; // standard scene duration (3s)

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BasicMotion"
        component={BasicMotion}
        durationInFrames={SCENE * 5}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TransitionShowcase"
        component={TransitionShowcase}
        durationInFrames={11 * 60 - 10 * 20}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TextAnimations"
        component={TextAnimations}
        durationInFrames={SCENE * 7}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DataViz"
        component={DataViz}
        durationInFrames={SCENE * 5}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VisualEffects"
        component={VisualEffects}
        durationInFrames={SCENE * 6}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LayoutDemo"
        component={LayoutDemo}
        durationInFrames={SCENE * 5}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StudioIntegration"
        component={StudioIntegration}
        durationInFrames={SCENE * 3}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
