import type {
  MotionOptions,
  DurationToken,
  EaseToken,
  CubicBezier,
  StaggerToken,
} from '../tokens/types';

// ─── Descriptor Types ───

/**
 * Describes a single animation step with its type and options.
 */
export interface AnimationDescriptor {
  type: string;
  options: MotionOptions;
}

/**
 * Describes a composition of multiple animations (sequence, parallel, or stagger).
 */
export interface ComposedDescriptor {
  type: 'sequence' | 'parallel' | 'stagger';
  children: Array<AnimationDescriptor | ComposedDescriptor>;
  staggerDelay?: number;
}

// ─── Special Animation Option Types ───

export interface PopOptions {
  /** Peak scale value. Default: 1.05 */
  peakScale?: number;
  /** Duration of the pop (up + down). Token or frame count. */
  duration?: DurationToken | number;
  /** Delay before starting. */
  delay?: DurationToken | number;
  /** Easing for the pop. */
  ease?: EaseToken | CubicBezier;
}

export interface SpinOptions {
  /** Degrees per full cycle. Default: 360 */
  degrees?: number;
  /** Duration of one full rotation. */
  duration?: DurationToken | number;
  /** Delay before starting. */
  delay?: DurationToken | number;
  /** Easing for the spin. */
  ease?: EaseToken | CubicBezier;
  /** Number of rotations. Default: 1. Use Infinity for continuous. */
  loops?: number;
}

export type WipeDirection = 'left' | 'right' | 'up' | 'down';

export interface WipeOptions {
  /** Direction the wipe reveals from. Default: 'left' */
  direction?: WipeDirection;
  /** Duration of the wipe. */
  duration?: DurationToken | number;
  /** Delay before starting. */
  delay?: DurationToken | number;
  /** Easing for the wipe. */
  ease?: EaseToken | CubicBezier;
}

export type MaskShape = 'circle' | 'inset' | 'ellipse';

export interface MaskOptions {
  /** Shape of the reveal mask. Default: 'inset' */
  shape?: MaskShape;
  /** Duration of the mask animation. */
  duration?: DurationToken | number;
  /** Delay before starting. */
  delay?: DurationToken | number;
  /** Easing for the mask reveal. */
  ease?: EaseToken | CubicBezier;
}

// ─── Builder Result ───

/**
 * Result of calling .build() on a MotionBuilder.
 * Holds an ordered list of animation descriptors and optional composition.
 */
export interface MotionBuildResult {
  descriptors: AnimationDescriptor[];
  composed?: ComposedDescriptor;
}

// ─── Descriptor Factories ───

function createDescriptor(type: string, options: MotionOptions = {}): AnimationDescriptor {
  return { type, options };
}

function createPopDescriptor(opts: PopOptions = {}): AnimationDescriptor {
  const { peakScale = 1.05, ...rest } = opts;
  return createDescriptor('pop', { from: 1, to: peakScale, ...rest });
}

function createSpinDescriptor(opts: SpinOptions = {}): AnimationDescriptor {
  const { degrees = 360, loops = 1, ...rest } = opts;
  return createDescriptor('spin', { from: 0, to: degrees * loops, ...rest });
}

function createWipeDescriptor(opts: WipeOptions = {}): AnimationDescriptor {
  const { direction = 'left', ...rest } = opts;
  return createDescriptor('wipe', { ...rest, distance: direction });
}

function createMaskDescriptor(opts: MaskOptions = {}): AnimationDescriptor {
  const { shape = 'inset', ...rest } = opts;
  return createDescriptor('mask', { ...rest, distance: shape });
}

// ─── Motion Builder (Chainable API) ───

/**
 * Chainable motion builder for composing animation descriptors.
 *
 * @example
 * ```ts
 * const anim = motion()
 *   .fadeIn({ duration: 'fast' })
 *   .slideUp({ distance: 'md' })
 *   .build();
 * ```
 */
export class MotionBuilder {
  private _descriptors: AnimationDescriptor[] = [];

  // --- Opacity ---

  fadeIn(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('fadeIn', { from: 0, to: 1, ...opts }));
    return this;
  }

  fadeOut(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('fadeOut', { from: 1, to: 0, ...opts }));
    return this;
  }

  fade(opts: MotionOptions): this {
    this._descriptors.push(createDescriptor('fade', opts));
    return this;
  }

  // --- Position ---

  slideUp(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('slideUp', opts));
    return this;
  }

  slideDown(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('slideDown', opts));
    return this;
  }

  slideLeft(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('slideLeft', opts));
    return this;
  }

  slideRight(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('slideRight', opts));
    return this;
  }

  slide(opts: MotionOptions & { x?: number; y?: number }): this {
    this._descriptors.push(createDescriptor('slide', opts));
    return this;
  }

  // --- Scale ---

  scaleIn(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('scaleIn', opts));
    return this;
  }

  scaleOut(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('scaleOut', opts));
    return this;
  }

  scale(opts: MotionOptions): this {
    this._descriptors.push(createDescriptor('scale', opts));
    return this;
  }

  // --- Rotation ---

  rotateIn(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('rotateIn', opts));
    return this;
  }

  rotate(opts: MotionOptions): this {
    this._descriptors.push(createDescriptor('rotate', opts));
    return this;
  }

  // --- Blur ---

  blurIn(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('blurIn', opts));
    return this;
  }

  blurOut(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('blurOut', opts));
    return this;
  }

  // --- Special: Pop ---

  pop(opts?: PopOptions): this {
    this._descriptors.push(createPopDescriptor(opts));
    return this;
  }

  // --- Special: Spin ---

  spin(opts?: SpinOptions): this {
    this._descriptors.push(createSpinDescriptor(opts));
    return this;
  }

  // --- Special: Mask ---

  mask(opts?: MaskOptions): this {
    this._descriptors.push(createMaskDescriptor(opts));
    return this;
  }

  // --- Special: Wipe ---

  wipe(opts?: WipeOptions): this {
    this._descriptors.push(createWipeDescriptor(opts));
    return this;
  }

  // --- Special: Glitch ---

  glitch(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('glitch', opts));
    return this;
  }

  // --- Special: Typewriter ---

  typewriter(opts?: MotionOptions): this {
    this._descriptors.push(createDescriptor('typewriter', opts));
    return this;
  }

  // --- Composition (chainable) ---

  /**
   * Compose child descriptors in sequence (one after another).
   * Returns a new MotionBuilder wrapping the composed descriptor.
   */
  sequence(
    ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
  ): this {
    const normalized = children.map(normalizeToDescriptorOrComposed);
    this._descriptors.push(
      createDescriptor('__composed__', {}),
    );
    // Store the composition as a special descriptor
    (this as MotionBuilderInternal)._composed = {
      type: 'sequence',
      children: normalized,
    };
    return this;
  }

  /**
   * Compose child descriptors in parallel (all at the same time).
   * Returns a new MotionBuilder wrapping the composed descriptor.
   */
  parallel(
    ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
  ): this {
    const normalized = children.map(normalizeToDescriptorOrComposed);
    this._descriptors.push(
      createDescriptor('__composed__', {}),
    );
    (this as MotionBuilderInternal)._composed = {
      type: 'parallel',
      children: normalized,
    };
    return this;
  }

  /**
   * Compose child descriptors with staggered delays.
   */
  stagger(
    staggerDelay: StaggerToken | number,
    ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
  ): this {
    const normalized = children.map(normalizeToDescriptorOrComposed);
    this._descriptors.push(
      createDescriptor('__composed__', {}),
    );
    (this as MotionBuilderInternal)._composed = {
      type: 'stagger',
      children: normalized,
      staggerDelay: typeof staggerDelay === 'number' ? staggerDelay : undefined,
      staggerToken: typeof staggerDelay === 'string' ? staggerDelay : undefined,
    } as ComposedDescriptor & { staggerToken?: StaggerToken };
    return this;
  }

  // --- Build ---

  /**
   * Finalize and return the build result containing all descriptors.
   */
  build(): MotionBuildResult {
    const internal = this as MotionBuilderInternal;
    return {
      descriptors: this._descriptors.filter((d) => d.type !== '__composed__'),
      composed: internal._composed,
    };
  }
}

/** Internal type to access the _composed field */
interface MotionBuilderInternal extends MotionBuilder {
  _composed?: ComposedDescriptor;
}

// ─── Normalization Helpers ───

/**
 * Normalize a build result, descriptor, or composed descriptor
 * into a single AnimationDescriptor or ComposedDescriptor.
 */
function normalizeToDescriptorOrComposed(
  input: AnimationDescriptor | ComposedDescriptor | MotionBuildResult,
): AnimationDescriptor | ComposedDescriptor {
  if ('descriptors' in input) {
    // MotionBuildResult
    if (input.composed) {
      return input.composed;
    }
    if (input.descriptors.length === 1) {
      return input.descriptors[0];
    }
    // Wrap multiple descriptors as a parallel composition
    return {
      type: 'parallel',
      children: input.descriptors,
    };
  }
  return input;
}

// ─── Static API (object-style, backwards compatible) ───

/**
 * Programmatic motion API.
 * Call as a function `motion()` to get a chainable builder,
 * or use static methods like `motion.fadeIn()` for quick descriptors.
 *
 * @example
 * ```ts
 * // Builder pattern
 * const anim = motion().fadeIn({ duration: 'fast' }).slideUp().build();
 *
 * // Static descriptor
 * const desc = motion.fadeIn({ duration: 'fast' });
 *
 * // Composition
 * const seq = motion.sequence(
 *   motion.fadeIn(),
 *   motion.slideUp(),
 * );
 * ```
 */
export interface MotionStatic {
  /** Create a new chainable MotionBuilder */
  (): MotionBuilder;

  // --- Opacity ---
  fadeIn: (opts?: MotionOptions) => AnimationDescriptor;
  fadeOut: (opts?: MotionOptions) => AnimationDescriptor;
  fade: (opts: MotionOptions) => AnimationDescriptor;

  // --- Position ---
  slideUp: (opts?: MotionOptions) => AnimationDescriptor;
  slideDown: (opts?: MotionOptions) => AnimationDescriptor;
  slideLeft: (opts?: MotionOptions) => AnimationDescriptor;
  slideRight: (opts?: MotionOptions) => AnimationDescriptor;
  slide: (opts: MotionOptions & { x?: number; y?: number }) => AnimationDescriptor;

  // --- Scale ---
  scaleIn: (opts?: MotionOptions) => AnimationDescriptor;
  scaleOut: (opts?: MotionOptions) => AnimationDescriptor;
  scale: (opts: MotionOptions) => AnimationDescriptor;

  // --- Rotation ---
  rotateIn: (opts?: MotionOptions) => AnimationDescriptor;
  rotate: (opts: MotionOptions) => AnimationDescriptor;

  // --- Blur ---
  blurIn: (opts?: MotionOptions) => AnimationDescriptor;
  blurOut: (opts?: MotionOptions) => AnimationDescriptor;

  // --- Special ---
  pop: (opts?: PopOptions) => AnimationDescriptor;
  spin: (opts?: SpinOptions) => AnimationDescriptor;
  mask: (opts?: MaskOptions) => AnimationDescriptor;
  wipe: (opts?: WipeOptions) => AnimationDescriptor;
  glitch: (opts?: MotionOptions) => AnimationDescriptor;
  typewriter: (opts?: MotionOptions) => AnimationDescriptor;

  // --- Composition ---
  sequence: (
    ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
  ) => ComposedDescriptor;
  parallel: (
    ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
  ) => ComposedDescriptor;
  stagger: (
    staggerDelay: StaggerToken | number,
    ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
  ) => ComposedDescriptor;
}

/**
 * The main `motion` export.
 * Callable as `motion()` to get a builder, or use static methods directly.
 */
export const motion: MotionStatic = Object.assign(
  // Callable: motion() returns a new builder
  function motionFactory(): MotionBuilder {
    return new MotionBuilder();
  },
  {
    // --- Opacity ---
    fadeIn: (opts?: MotionOptions) => createDescriptor('fadeIn', { from: 0, to: 1, ...opts }),
    fadeOut: (opts?: MotionOptions) => createDescriptor('fadeOut', { from: 1, to: 0, ...opts }),
    fade: (opts: MotionOptions) => createDescriptor('fade', opts),

    // --- Position ---
    slideUp: (opts?: MotionOptions) => createDescriptor('slideUp', opts),
    slideDown: (opts?: MotionOptions) => createDescriptor('slideDown', opts),
    slideLeft: (opts?: MotionOptions) => createDescriptor('slideLeft', opts),
    slideRight: (opts?: MotionOptions) => createDescriptor('slideRight', opts),
    slide: (opts: MotionOptions & { x?: number; y?: number }) => createDescriptor('slide', opts),

    // --- Scale ---
    scaleIn: (opts?: MotionOptions) => createDescriptor('scaleIn', opts),
    scaleOut: (opts?: MotionOptions) => createDescriptor('scaleOut', opts),
    scale: (opts: MotionOptions) => createDescriptor('scale', opts),

    // --- Rotation ---
    rotateIn: (opts?: MotionOptions) => createDescriptor('rotateIn', opts),
    rotate: (opts: MotionOptions) => createDescriptor('rotate', opts),

    // --- Blur ---
    blurIn: (opts?: MotionOptions) => createDescriptor('blurIn', opts),
    blurOut: (opts?: MotionOptions) => createDescriptor('blurOut', opts),

    // --- Special ---
    pop: (opts?: PopOptions) => createPopDescriptor(opts),
    spin: (opts?: SpinOptions) => createSpinDescriptor(opts),
    mask: (opts?: MaskOptions) => createMaskDescriptor(opts),
    wipe: (opts?: WipeOptions) => createWipeDescriptor(opts),
    glitch: (opts?: MotionOptions) => createDescriptor('glitch', opts),
    typewriter: (opts?: MotionOptions) => createDescriptor('typewriter', opts),

    // --- Composition ---
    sequence: (
      ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
    ): ComposedDescriptor => ({
      type: 'sequence',
      children: children.map(normalizeToDescriptorOrComposed),
    }),

    parallel: (
      ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
    ): ComposedDescriptor => ({
      type: 'parallel',
      children: children.map(normalizeToDescriptorOrComposed),
    }),

    stagger: (
      staggerDelay: StaggerToken | number,
      ...children: Array<AnimationDescriptor | ComposedDescriptor | MotionBuildResult>
    ): ComposedDescriptor => ({
      type: 'stagger',
      children: children.map(normalizeToDescriptorOrComposed),
      staggerDelay: typeof staggerDelay === 'number' ? staggerDelay : undefined,
    }),
  },
);

// ─── Composition Utility Functions ───

/**
 * Calculate the total duration (in frames) of a descriptor tree.
 * Useful for scheduling sequences.
 */
export function getDescriptorDuration(
  desc: AnimationDescriptor | ComposedDescriptor,
  resolveDurationFn: (token: DurationToken | number | undefined) => number,
): number {
  if ('options' in desc && desc.type !== 'sequence' && desc.type !== 'parallel' && desc.type !== 'stagger') {
    // Single animation descriptor
    const dur = resolveDurationFn(desc.options.duration);
    const delay = desc.options.delay !== undefined ? resolveDurationFn(desc.options.delay) : 0;
    return dur + delay;
  }

  const composed = desc as ComposedDescriptor;
  const childDurations = composed.children.map((child) =>
    getDescriptorDuration(child, resolveDurationFn),
  );

  switch (composed.type) {
    case 'sequence':
      return childDurations.reduce((sum, d) => sum + d, 0);

    case 'parallel':
      return Math.max(...childDurations, 0);

    case 'stagger': {
      const staggerFrames = composed.staggerDelay ?? 0;
      const maxChildDuration = Math.max(...childDurations, 0);
      const totalStagger = staggerFrames * (composed.children.length - 1);
      return maxChildDuration + totalStagger;
    }

    default:
      return 0;
  }
}

/**
 * Flatten a composed descriptor tree into a list of
 * { descriptor, startFrame } entries for rendering.
 */
export interface FlattenedAnimation {
  descriptor: AnimationDescriptor;
  startFrame: number;
}

export function flattenDescriptors(
  desc: AnimationDescriptor | ComposedDescriptor,
  resolveDurationFn: (token: DurationToken | number | undefined) => number,
  offsetFrame: number = 0,
): FlattenedAnimation[] {
  if ('options' in desc && desc.type !== 'sequence' && desc.type !== 'parallel' && desc.type !== 'stagger') {
    return [{ descriptor: desc, startFrame: offsetFrame }];
  }

  const composed = desc as ComposedDescriptor;
  const results: FlattenedAnimation[] = [];

  switch (composed.type) {
    case 'sequence': {
      let cursor = offsetFrame;
      for (const child of composed.children) {
        const childEntries = flattenDescriptors(child, resolveDurationFn, cursor);
        results.push(...childEntries);
        cursor += getDescriptorDuration(child, resolveDurationFn);
      }
      break;
    }

    case 'parallel': {
      for (const child of composed.children) {
        const childEntries = flattenDescriptors(child, resolveDurationFn, offsetFrame);
        results.push(...childEntries);
      }
      break;
    }

    case 'stagger': {
      const staggerFrames = composed.staggerDelay ?? 0;
      composed.children.forEach((child, index) => {
        const staggerOffset = offsetFrame + index * staggerFrames;
        const childEntries = flattenDescriptors(child, resolveDurationFn, staggerOffset);
        results.push(...childEntries);
      });
      break;
    }
  }

  return results;
}
