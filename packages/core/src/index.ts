// ─── Tokens ───
export type {
  CubicBezier,
  SpringConfig,
  StaggerFn,
  StaggerPattern,
  DurationToken,
  EaseToken,
  SpringToken,
  StaggerToken,
  DistanceToken,
  ScaleToken,
  RotateToken,
  BlurToken,
  MotionTokens,
  EnterPreset,
  MotionOptions,
  FrameFXConfig,
  DeepPartial,
} from './tokens/types';

export { defaultTokens, BASE_FPS } from './tokens/defaults';
export { convertTokensToFps } from './tokens/convert';
export {
  resolveDuration,
  resolveEase,
  resolveDistance,
  resolveScale,
  resolveRotation,
  resolveBlur,
  resolveSpring,
  resolveStagger,
  bezierToEasing,
} from './tokens/resolve';

// ─── Context / Provider ───
export { MographProvider, useTokens } from './context/MographProvider';
export type { MographProviderProps } from './context/MographProvider';

// ─── Hooks ───
export { useFade } from './hooks/useFade';
export type { FadeOptions } from './hooks/useFade';
export { useSlide } from './hooks/useSlide';
export type { SlideOptions, SlideDirection } from './hooks/useSlide';
export { useScale } from './hooks/useScale';
export type { ScaleOptions } from './hooks/useScale';
export { useRotate } from './hooks/useRotate';
export type { RotateOptions } from './hooks/useRotate';
export { useBlur } from './hooks/useBlur';
export type { BlurOptions } from './hooks/useBlur';
export { useAnimation } from './hooks/useAnimation';
export type { AnimationResult, AnimationOptions } from './hooks/useAnimation';

// ─── Components ───
export { Motion } from './components/Motion';
export type { MotionProps } from './components/Motion';
export { FadeIn, FadeOut } from './components/FadeIn';
export type { FadeInProps, FadeOutProps } from './components/FadeIn';
export { SlideUp, SlideDown, SlideLeft, SlideRight, SlideIn } from './components/SlideIn';
export type { SlideInProps } from './components/SlideIn';
export { ScaleIn, ScaleOut } from './components/ScaleIn';
export type { ScaleInProps } from './components/ScaleIn';
export { BlurIn } from './components/BlurIn';
export type { BlurInProps } from './components/BlurIn';

// ─── Functional API ───
export { motion, MotionBuilder, getDescriptorDuration, flattenDescriptors } from './utilities/motion';
export type {
  AnimationDescriptor,
  ComposedDescriptor,
  MotionBuildResult,
  MotionStatic,
  FlattenedAnimation,
  PopOptions,
  SpinOptions,
  WipeOptions,
  WipeDirection,
  MaskOptions,
  MaskShape,
} from './utilities/motion';

// ─── Composition Hooks ───
export {
  useSequence,
  useParallel,
  useStaggeredAnimation,
  useComposedMotion,
} from './hooks/useCompose';
export type {
  ComposedAnimationStyle,
  ComposedAnimationResult,
  SequenceOptions,
  ParallelOptions,
  StaggeredAnimationOptions,
  StaggeredAnimationResult,
  StaggerPatternName,
  ComposedMotionOptions,
} from './hooks/useCompose';

// ─── Config ───
export { defineConfig } from './config';

// ─── Animation Primitives ───
export type {
  AnimationValues,
  AnimationFn,
  AnimationRef,
  Phase,
  EasingSpec,
  PhaseTiming,
  ResolvedTiming,
  SpatialElement,
  SpatialPatternFn,
  MergeOp,
  MergeStrategy,
  PhaseAnimationMap,
  PhaseTimingMap,
  PrimitiveDefinition,
  Primitive,
  TimelineEntry,
  UsePrimitiveOptions,
  UsePhaseOptions,
  UseSpatialOptions,
  UseTimelineOptions,
  CameraEffect,
  UseCameraOptions,
  AnimationHookResult,
  SpatialHookResult,
  TimelineHookResult,
  CameraHookResult,
  LibraryEntry,
} from './primitives';

// Primitives: Merge System
export { IDENTITY_VALUES, DEFAULT_MERGE_STRATEGY, mergeValues, mergeAll } from './primitives';

// Primitives: Apply
export { applyValues, buildTransform, buildFilter, buildGlow } from './primitives';

// Primitives: Phase Engine
export { computePhaseProgress, resolvePhaseTiming, resolveEasingSpec } from './primitives';

// Primitives: Evaluate
export { evaluate, evaluateAndMerge, evaluatePrimitive } from './primitives';

// Primitives: Spatial Patterns
export {
  cascade,
  ripple,
  wave,
  field,
  spatialStagger,
  gridElements,
  listElements,
} from './primitives';

// Primitives: Factory
export { createPrimitive, extendPrimitive } from './primitives';

// Primitives: Library
export {
  resolveAnimation,
  registerAnimation,
  getAnimationNames,
  getAnimationsByCategory,
  // Opacity
  fadeIn, fadeOut, flash, flicker, fadeInOut, blink, dimTo, pulseOpacity,
  // Position
  slideUp as primSlideUp, slideDown as primSlideDown,
  slideLeft as primSlideLeft, slideRight as primSlideRight,
  slideUpBy, slideDownBy, slideLeftBy, slideRightBy,
  drift, bounce, shake, orbit, jitter,
  // Scale
  growIn, shrinkOut, pop, breathe, pulse, squeeze, stretch, elasticIn,
  // Rotation
  spinIn, spinOut, tilt, wobble, rock, flip, spiralIn, pendulum,
  // Blur
  focusIn, focusOut, defocus, rackFocus, softPulse, motionBlur,
  // Clip
  irisOpen, irisClose, wipeLeft, wipeRight, wipeUp, wipeDown,
  reveal, curtain, diamond, hexagon, blinds,
  // Glow
  glowIn, glowOut, pulsateGlow, neonFlicker, shimmer, breatheGlow,
  // Stroke
  drawIn, eraseOut, dashMarch, strokePulse, strokeGrow, strokeShrink,
  // Color
  colorShift, flashColor, desaturate, warmShift, coolShift, invertShift,
  // Camera
  cameraShake, cameraZoom, cameraZoomBy, cameraPan, cameraPanBy,
  cameraDolly, cameraRack, cameraVertigo, cameraTilt, cameraRoll,
  // Composite
  popIn, popOut, bounceIn, materialise, slideAndFade,
  dissolve, dropIn, zoomBlur, glitchIn, typewriterReveal,
} from './primitives';

// Primitives: Hooks
export { usePrimitive } from './primitives';
export { usePhase } from './primitives';
export { useSpatial } from './primitives';
export { useTimeline } from './primitives';
export { useCamera } from './primitives';
