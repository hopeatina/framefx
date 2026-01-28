import type {
  CubicBezier,
  SpringConfig,
  DurationToken,
  EaseToken,
  MotionTokens,
} from '../tokens/types';

// ─── Universal Value Space ───

/** All animatable properties in the system */
export interface AnimationValues {
  // Spatial transforms
  x?: number;
  y?: number;
  z?: number;
  scaleX?: number;
  scaleY?: number;
  rotate?: number;
  rotateX?: number;
  rotateY?: number;
  skewX?: number;
  skewY?: number;
  originX?: number;
  originY?: number;

  // Visual
  opacity?: number;
  blur?: number;
  brightness?: number;
  contrast?: number;
  saturate?: number;
  hueRotate?: number;
  grayscale?: number;
  sepia?: number;
  invert?: number;

  // Clip
  clipPath?: string;

  // Color
  color?: string;
  backgroundColor?: string;
  borderColor?: string;

  // Glow
  glowRadius?: number;
  glowColor?: string;
  glowIntensity?: number;

  // SVG
  strokeDashoffset?: number;
  strokeDasharray?: number;
  strokeWidth?: number;
  stroke?: string;
  fill?: string;

  // Typography
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  lineHeight?: number;

  // Camera
  cameraX?: number;
  cameraY?: number;
  cameraZoom?: number;
  cameraRotate?: number;

  // Custom extension point
  custom?: Record<string, number | string>;
}

// ─── Core Primitives ───

/** A pure animation function: progress (0-1) → values */
export type AnimationFn = (progress: number) => AnimationValues;

/** An animation reference: either a function or a string name from the library */
export type AnimationRef = AnimationFn | string;

// ─── Phase System ───

/** The 5 animation phases */
export type Phase = 'in' | 'out' | 'loop' | 'accent' | 'shift';

/** Easing specification: token name, cubic bezier, spring config, or raw function */
export type EasingSpec =
  | EaseToken
  | CubicBezier
  | SpringConfig
  | ((t: number) => number);

/** Timing configuration for a phase */
export interface PhaseTiming {
  delay?: DurationToken | number;
  duration?: DurationToken | number;
  easing?: EasingSpec;
  iterations?: number;
  alternate?: boolean;
  hold?: number;
}

/** Resolved timing with all values as concrete numbers/functions */
export interface ResolvedTiming {
  delay: number;
  duration: number;
  easing: (t: number) => number;
  iterations: number;
  alternate: boolean;
  hold: number;
}

// ─── Spatial Patterns ───

/** An element in spatial space (normalized 0-1 coordinates) */
export interface SpatialElement {
  index: number;
  x: number;
  y: number;
}

/** Spatial pattern function: modifies progress per-element */
export type SpatialPatternFn = (
  progress: number,
  element: SpatialElement,
  total: number,
) => number;

// ─── Merge System ───

/** Operations for combining animation values */
export type MergeOp = 'add' | 'multiply' | 'max' | 'min' | 'last';

/** Per-property merge operation mapping */
export type MergeStrategy = Partial<Record<keyof AnimationValues, MergeOp>>;

// ─── Primitive Definition ───

/** Phase-to-animation mapping */
export type PhaseAnimationMap = Partial<Record<Phase, AnimationRef>>;

/** Phase-to-timing mapping */
export type PhaseTimingMap = Partial<Record<Phase, PhaseTiming>>;

/** Input definition for creating a primitive */
export interface PrimitiveDefinition {
  name: string;
  defaults?: Partial<AnimationValues>;
  phases?: PhaseAnimationMap;
  phaseTiming?: PhaseTimingMap;
  mergeStrategy?: MergeStrategy;
}

/** Resolved primitive with all references resolved */
export interface Primitive {
  name: string;
  defaults: Partial<AnimationValues>;
  phases: Partial<Record<Phase, AnimationFn>>;
  phaseTiming: PhaseTimingMap;
  mergeStrategy?: MergeStrategy;
}

// ─── Timeline ───

/** A single timeline entry */
export interface TimelineEntry {
  at: number;
  phase: Phase;
  animation: AnimationRef;
  timing?: PhaseTiming;
}

// ─── Hook Option Types ───

/** Options for usePrimitive hook */
export interface UsePrimitiveOptions {
  primitive: Primitive;
  phase: Phase;
  startFrame?: number;
  timing?: PhaseTiming;
}

/** Options for usePhase hook */
export interface UsePhaseOptions {
  animations: AnimationRef[];
  phase: Phase;
  startFrame?: number;
  timing?: PhaseTiming;
  mergeStrategy?: MergeStrategy;
}

/** Options for useSpatial hook */
export interface UseSpatialOptions {
  animation: AnimationRef;
  pattern: SpatialPatternFn;
  elements: SpatialElement[];
  phase: Phase;
  timing?: PhaseTiming;
}

/** Options for useTimeline hook */
export interface UseTimelineOptions {
  entries: TimelineEntry[];
  mergeStrategy?: MergeStrategy;
}

/** A single camera effect entry */
export interface CameraEffect {
  animation: AnimationRef;
  phase: Phase;
  timing?: PhaseTiming & { at?: number };
}

/** Options for useCamera hook */
export interface UseCameraOptions {
  effects: CameraEffect[];
}

// ─── Hook Return Types ───

/** Result from usePrimitive and usePhase hooks */
export interface AnimationHookResult {
  values: AnimationValues;
  style: React.CSSProperties;
  progress: number;
  active: boolean;
}

/** Result from useSpatial hook */
export interface SpatialHookResult {
  getValues: (index: number) => AnimationValues;
  getStyle: (index: number) => React.CSSProperties;
  getProgress: (index: number) => number;
  count: number;
}

/** Result from useTimeline hook */
export interface TimelineHookResult {
  values: AnimationValues;
  style: React.CSSProperties;
  activePhase: Phase | null;
  totalDuration: number;
}

/** Result from useCamera hook */
export interface CameraHookResult {
  values: AnimationValues;
  style: React.CSSProperties;
}

// ─── Library Registry ───

/** Animation library entry */
export interface LibraryEntry {
  fn: AnimationFn;
  category: string;
  defaultPhase?: Phase;
}

/** Re-export token types used in the primitives system */
export type { CubicBezier, SpringConfig, DurationToken, EaseToken, MotionTokens };
