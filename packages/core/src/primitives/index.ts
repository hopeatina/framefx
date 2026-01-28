// ─── Types ───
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
} from './types';

// ─── Merge System ───
export { IDENTITY_VALUES, DEFAULT_MERGE_STRATEGY, mergeValues, mergeAll } from './merge';

// ─── Apply ───
export { applyValues, buildTransform, buildFilter, buildGlow } from './apply';

// ─── Phase Engine ───
export { computePhaseProgress, resolvePhaseTiming, resolveEasingSpec } from './phases';

// ─── Evaluate ───
export { evaluate, evaluateAndMerge, evaluatePrimitive } from './evaluate';

// ─── Spatial Patterns ───
export {
  cascade,
  ripple,
  wave,
  field,
  stagger as spatialStagger,
  gridElements,
  listElements,
} from './spatial';

// ─── Factory ───
export { createPrimitive, extendPrimitive } from './factory';

// ─── Library ───
export {
  resolveAnimation,
  registerAnimation,
  getAnimationNames,
  getAnimationsByCategory,
  // Opacity
  fadeIn, fadeOut, flash, flicker, fadeInOut, blink, dimTo, pulseOpacity,
  // Position
  slideUp, slideDown, slideLeft, slideRight,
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
} from './library';

// ─── Hooks ───
export { usePrimitive } from './hooks/usePrimitive';
export { usePhase } from './hooks/usePhase';
export { useSpatial } from './hooks/useSpatial';
export { useTimeline } from './hooks/useTimeline';
export { useCamera } from './hooks/useCamera';
