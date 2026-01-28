import { interpolate, useCurrentFrame } from 'remotion';
import { useTokens } from '../context/MographProvider';
import {
  resolveDuration,
  resolveEase,
  resolveDistance,
  resolveScale,
  resolveRotation,
  resolveBlur,
  resolveStagger,
  bezierToEasing,
} from '../tokens/resolve';
import type {
  DurationToken,
  EaseToken,
  CubicBezier,
  StaggerToken,
  MotionTokens,
} from '../tokens/types';
import type {
  AnimationDescriptor,
  ComposedDescriptor,
  FlattenedAnimation,
  MotionBuildResult,
  WipeDirection,
  MaskShape,
} from '../utilities/motion';
import {
  flattenDescriptors,
  getDescriptorDuration,
} from '../utilities/motion';

// ─── Composed Animation Style ───

export interface ComposedAnimationStyle {
  opacity: number;
  transform: string;
  filter: string;
  clipPath: string;
}

export interface ComposedAnimationResult {
  style: React.CSSProperties;
  values: ComposedAnimationStyle;
}

// ─── Stagger Types ───

export type StaggerPatternName = 'linear' | 'easeOut' | 'easeIn' | 'center' | 'edges' | 'random';

export interface StaggeredAnimationOptions {
  /** Number of items to stagger */
  count: number;
  /** Base stagger delay between items. Token or frame count. */
  stagger?: StaggerToken | number;
  /** Pattern for computing per-item delay. Default: 'linear'. */
  pattern?: StaggerPatternName;
  /** Total duration of each item's animation. Token or frame count. */
  duration?: DurationToken | number;
  /** Easing for each item. */
  ease?: EaseToken | CubicBezier;
}

export interface StaggeredAnimationResult {
  /** Get the delay (in frames) for a given item index */
  getDelay: (index: number) => number;
  /** Get interpolated progress (0..1) for a given item index */
  getProgress: (index: number) => number;
  /** Get the style for a given item index (opacity only by default) */
  getStyle: (index: number) => React.CSSProperties;
  /** Total duration of the staggered animation in frames */
  totalDuration: number;
}

// ─── Internal: Resolve a single descriptor to animated values ───

function resolveAnimationValues(
  descriptor: AnimationDescriptor,
  frame: number,
  startFrame: number,
  tokens: MotionTokens,
): {
  opacity: number;
  translateX: number;
  translateY: number;
  scale: number;
  rotate: number;
  blur: number;
  clipPath: string;
} {
  const { type, options } = descriptor;
  const dur = resolveDuration(options.duration, tokens, 'enter');
  const delay = options.delay !== undefined
    ? (typeof options.delay === 'number' ? options.delay : resolveDuration(options.delay, tokens))
    : 0;
  const ease = resolveEase(options.ease, tokens, 'enter');
  const easing = bezierToEasing(ease);

  const localStart = startFrame + delay;
  const localEnd = localStart + dur;

  // Default neutral values
  let opacity = 1;
  let translateX = 0;
  let translateY = 0;
  let scale = 1;
  let rotate = 0;
  let blur = 0;
  let clipPath = 'none';

  switch (type) {
    case 'fadeIn': {
      const from = options.from ?? 0;
      const to = options.to ?? 1;
      opacity = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'fadeOut': {
      const from = options.from ?? 1;
      const to = options.to ?? 0;
      opacity = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'fade': {
      const from = options.from ?? 0;
      const to = options.to ?? 1;
      opacity = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'slideUp': {
      const dist = typeof resolveDistance(options.distance, tokens, 'md') === 'number'
        ? resolveDistance(options.distance, tokens, 'md') as number
        : 50;
      const progress = interpolate(frame, [localStart, localEnd], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      translateY = progress * dist;
      break;
    }

    case 'slideDown': {
      const dist = typeof resolveDistance(options.distance, tokens, 'md') === 'number'
        ? resolveDistance(options.distance, tokens, 'md') as number
        : 50;
      const progress = interpolate(frame, [localStart, localEnd], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      translateY = -progress * dist;
      break;
    }

    case 'slideLeft': {
      const dist = typeof resolveDistance(options.distance, tokens, 'md') === 'number'
        ? resolveDistance(options.distance, tokens, 'md') as number
        : 50;
      const progress = interpolate(frame, [localStart, localEnd], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      translateX = progress * dist;
      break;
    }

    case 'slideRight': {
      const dist = typeof resolveDistance(options.distance, tokens, 'md') === 'number'
        ? resolveDistance(options.distance, tokens, 'md') as number
        : 50;
      const progress = interpolate(frame, [localStart, localEnd], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      translateX = -progress * dist;
      break;
    }

    case 'slide': {
      const slideOpts = options as typeof options & { x?: number; y?: number };
      const progress = interpolate(frame, [localStart, localEnd], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      translateX = progress * (slideOpts.x ?? 0);
      translateY = progress * (slideOpts.y ?? 0);
      break;
    }

    case 'scaleIn': {
      const from = resolveScale(options.from as number | undefined, tokens, 'small');
      const to = options.to ?? 1;
      scale = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'scaleOut': {
      const from = options.from ?? 1;
      const to = resolveScale(options.to as number | undefined, tokens, 'small');
      scale = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'scale': {
      const from = options.from ?? 1;
      const to = options.to ?? 1;
      scale = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'pop': {
      // Pop: scale up to peak then back to 1.0
      const from = options.from ?? 1;
      const peak = options.to ?? 1.05;
      const midFrame = localStart + dur / 2;

      if (frame <= midFrame) {
        scale = interpolate(frame, [localStart, midFrame], [from, peak], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        });
      } else {
        scale = interpolate(frame, [midFrame, localEnd], [peak, from], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing,
        });
      }
      break;
    }

    case 'rotateIn': {
      const from = resolveRotation(options.from as number | undefined, tokens, 'small');
      const to = options.to ?? 0;
      rotate = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'rotate': {
      const from = options.from ?? 0;
      const to = options.to ?? 0;
      rotate = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'spin': {
      // Continuous rotation
      const from = options.from ?? 0;
      const to = options.to ?? 360;
      rotate = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'blurIn': {
      const from = resolveBlur(options.from as number | undefined, tokens, 'soft');
      const to = options.to ?? 0;
      blur = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'blurOut': {
      const from = options.from ?? 0;
      const to = resolveBlur(options.to as number | undefined, tokens, 'soft');
      blur = interpolate(frame, [localStart, localEnd], [from, to], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      break;
    }

    case 'wipe': {
      const direction = (options.distance as WipeDirection) ?? 'left';
      const progress = interpolate(frame, [localStart, localEnd], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      clipPath = computeWipeClipPath(direction, progress);
      break;
    }

    case 'mask': {
      const shape = (options.distance as MaskShape) ?? 'inset';
      const progress = interpolate(frame, [localStart, localEnd], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing,
      });
      clipPath = computeMaskClipPath(shape, progress);
      break;
    }

    default:
      // Unknown type, return neutral values
      break;
  }

  return { opacity, translateX, translateY, scale, rotate, blur, clipPath };
}

// ─── Clip Path Helpers ───

function computeWipeClipPath(direction: WipeDirection, progress: number): string {
  switch (direction) {
    case 'left':
      return `inset(0 ${100 - progress}% 0 0)`;
    case 'right':
      return `inset(0 0 0 ${100 - progress}%)`;
    case 'up':
      return `inset(0 0 ${100 - progress}% 0)`;
    case 'down':
      return `inset(${100 - progress}% 0 0 0)`;
    default:
      return 'none';
  }
}

function computeMaskClipPath(shape: MaskShape, progress: number): string {
  switch (shape) {
    case 'circle': {
      // Circle reveal from center, 0% to ~71% radius (covers full rect)
      const radius = progress * 71;
      return `circle(${radius}% at 50% 50%)`;
    }
    case 'ellipse': {
      const rx = progress * 71;
      const ry = progress * 71;
      return `ellipse(${rx}% ${ry}% at 50% 50%)`;
    }
    case 'inset':
    default: {
      // Inset from edges to reveal
      const inset = (1 - progress) * 50;
      return `inset(${inset}% ${inset}% ${inset}% ${inset}%)`;
    }
  }
}

// ─── Merge animated values across multiple descriptors ───

interface AnimatedValues {
  opacity: number;
  translateX: number;
  translateY: number;
  scale: number;
  rotate: number;
  blur: number;
  clipPath: string;
}

function mergeAnimatedValues(entries: AnimatedValues[]): AnimatedValues {
  let opacity = 1;
  let translateX = 0;
  let translateY = 0;
  let scale = 1;
  let rotate = 0;
  let blur = 0;
  let clipPath = 'none';

  for (const v of entries) {
    // Opacity: multiply (so two fadeIns compose)
    opacity *= v.opacity;
    // Translate: add
    translateX += v.translateX;
    translateY += v.translateY;
    // Scale: multiply
    scale *= v.scale;
    // Rotate: add
    rotate += v.rotate;
    // Blur: add
    blur += v.blur;
    // ClipPath: use the last non-"none" value
    if (v.clipPath !== 'none') {
      clipPath = v.clipPath;
    }
  }

  return { opacity, translateX, translateY, scale, rotate, blur, clipPath };
}

function valuesToStyle(values: AnimatedValues): React.CSSProperties {
  const transforms: string[] = [];
  if (values.translateX !== 0 || values.translateY !== 0) {
    transforms.push(`translate(${values.translateX}px, ${values.translateY}px)`);
  }
  if (values.scale !== 1) {
    transforms.push(`scale(${values.scale})`);
  }
  if (values.rotate !== 0) {
    transforms.push(`rotate(${values.rotate}deg)`);
  }

  const style: React.CSSProperties = {
    opacity: values.opacity,
    transform: transforms.length > 0 ? transforms.join(' ') : undefined,
    filter: values.blur > 0 ? `blur(${values.blur}px)` : undefined,
    clipPath: values.clipPath !== 'none' ? values.clipPath : undefined,
  };

  return style;
}

// ─── useSequence Hook ───

export interface SequenceOptions {
  /** Array of animation descriptors or build results to play in sequence */
  animations: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>;
}

/**
 * Hook that composes animations sequentially, each starting when the previous ends.
 *
 * @example
 * ```tsx
 * const { style } = useSequence({
 *   animations: [
 *     motion.fadeIn({ duration: 'fast' }),
 *     motion.slideUp({ distance: 'md' }),
 *   ],
 * });
 * ```
 */
export function useSequence(options: SequenceOptions): ComposedAnimationResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const resolveDur = (token: DurationToken | number | undefined) =>
    resolveDuration(token, tokens, 'enter');

  const composed: ComposedDescriptor = {
    type: 'sequence',
    children: options.animations.map(normalizeInput),
  };

  const flattened = flattenDescriptors(composed, resolveDur);
  const animValues = flattened.map((entry) =>
    resolveAnimationValues(entry.descriptor, frame, entry.startFrame, tokens),
  );

  const merged = mergeAnimatedValues(animValues);
  const style = valuesToStyle(merged);

  return {
    style,
    values: {
      opacity: merged.opacity,
      transform: style.transform ?? '',
      filter: style.filter ?? '',
      clipPath: style.clipPath ?? 'none',
    },
  };
}

// ─── useParallel Hook ───

export interface ParallelOptions {
  /** Array of animation descriptors or build results to play simultaneously */
  animations: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>;
}

/**
 * Hook that composes animations in parallel, all running at the same time.
 *
 * @example
 * ```tsx
 * const { style } = useParallel({
 *   animations: [
 *     motion.fadeIn(),
 *     motion.slideUp(),
 *   ],
 * });
 * ```
 */
export function useParallel(options: ParallelOptions): ComposedAnimationResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const resolveDur = (token: DurationToken | number | undefined) =>
    resolveDuration(token, tokens, 'enter');

  const composed: ComposedDescriptor = {
    type: 'parallel',
    children: options.animations.map(normalizeInput),
  };

  const flattened = flattenDescriptors(composed, resolveDur);
  const animValues = flattened.map((entry) =>
    resolveAnimationValues(entry.descriptor, frame, entry.startFrame, tokens),
  );

  const merged = mergeAnimatedValues(animValues);
  const style = valuesToStyle(merged);

  return {
    style,
    values: {
      opacity: merged.opacity,
      transform: style.transform ?? '',
      filter: style.filter ?? '',
      clipPath: style.clipPath ?? 'none',
    },
  };
}

// ─── useStaggeredAnimation Hook ───

/**
 * Hook for creating staggered animations across multiple items.
 * Returns helpers to compute per-item delay, progress, and style.
 *
 * @example
 * ```tsx
 * const { getDelay, getProgress, getStyle } = useStaggeredAnimation({
 *   count: 5,
 *   stagger: 'normal',
 *   pattern: 'easeOut',
 * });
 *
 * return items.map((item, i) => (
 *   <div style={getStyle(i)}>{item}</div>
 * ));
 * ```
 */
export function useStaggeredAnimation(
  options: StaggeredAnimationOptions,
): StaggeredAnimationResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const {
    count,
    stagger = 'normal',
    pattern = 'linear',
    duration,
    ease,
  } = options;

  const staggerDelay = resolveStagger(stagger, tokens, 'normal');
  const itemDuration = resolveDuration(duration, tokens, 'enter');
  const resolvedEase = resolveEase(ease, tokens, 'enter');
  const easing = bezierToEasing(resolvedEase);

  // Get the pattern function
  const patternFn = tokens.stagger.pattern[pattern]?.fn ?? ((index: number) => index);

  const getDelay = (index: number): number => {
    const patternIndex = patternFn(index, count);
    return patternIndex * staggerDelay;
  };

  const getProgress = (index: number): number => {
    const delay = getDelay(index);
    const localStart = delay;
    const localEnd = delay + itemDuration;

    return interpolate(frame, [localStart, localEnd], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing,
    });
  };

  const getStyle = (index: number): React.CSSProperties => {
    const progress = getProgress(index);
    return {
      opacity: progress,
      transform: `translateY(${(1 - progress) * 20}px)`,
    };
  };

  // Total duration = max delay + item duration
  const maxPatternIndex = Math.max(
    ...Array.from({ length: count }, (_, i) => patternFn(i, count)),
    0,
  );
  const totalDuration = maxPatternIndex * staggerDelay + itemDuration;

  return {
    getDelay,
    getProgress,
    getStyle,
    totalDuration,
  };
}

// ─── useComposedMotion Hook ───

export interface ComposedMotionOptions {
  /** A build result from motion().build(), or a ComposedDescriptor */
  motion: MotionBuildResult | ComposedDescriptor;
}

/**
 * General-purpose hook that renders any MotionBuildResult or ComposedDescriptor
 * into animated CSS values.
 *
 * @example
 * ```tsx
 * const anim = motion()
 *   .sequence(
 *     motion().fadeIn({ duration: 'fast' }).build(),
 *     motion().slideUp({ distance: 'md' }).build(),
 *   )
 *   .build();
 *
 * const { style } = useComposedMotion({ motion: anim });
 * ```
 */
export function useComposedMotion(options: ComposedMotionOptions): ComposedAnimationResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const resolveDur = (token: DurationToken | number | undefined) =>
    resolveDuration(token, tokens, 'enter');

  let flattened: FlattenedAnimation[];

  if ('descriptors' in options.motion) {
    // MotionBuildResult
    const buildResult = options.motion;
    if (buildResult.composed) {
      flattened = flattenDescriptors(buildResult.composed, resolveDur);
    } else {
      // Treat descriptors as parallel
      const composed: ComposedDescriptor = {
        type: 'parallel',
        children: buildResult.descriptors,
      };
      flattened = flattenDescriptors(composed, resolveDur);
    }
  } else {
    // ComposedDescriptor directly
    flattened = flattenDescriptors(options.motion, resolveDur);
  }

  const animValues = flattened.map((entry) =>
    resolveAnimationValues(entry.descriptor, frame, entry.startFrame, tokens),
  );

  const merged = mergeAnimatedValues(animValues);
  const style = valuesToStyle(merged);

  return {
    style,
    values: {
      opacity: merged.opacity,
      transform: style.transform ?? '',
      filter: style.filter ?? '',
      clipPath: style.clipPath ?? 'none',
    },
  };
}

// ─── Input normalization ───

function normalizeInput(
  input: AnimationDescriptor | ComposedDescriptor | MotionBuildResult,
): AnimationDescriptor | ComposedDescriptor {
  if ('descriptors' in input) {
    if (input.composed) {
      return input.composed;
    }
    if (input.descriptors.length === 1) {
      return input.descriptors[0];
    }
    return { type: 'parallel', children: input.descriptors };
  }
  return input;
}
