import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import type { TransitionPresentationComponentProps } from '@remotion/transitions';

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

type PresentationDirection = 'entering' | 'exiting';

/**
 * A TransitionPresentation-compatible return value.
 * Each factory function returns `{ component }` where the component receives
 * `presentationDirection`, `presentationProgress`, and `passedProps`.
 */
interface TransitionPresentation<T extends Record<string, unknown> = Record<string, unknown>> {
  component: React.FC<TransitionPresentationComponentProps<T>>;
}

/**
 * Helper to build an AbsoluteFill wrapper with the given inline style.
 * This avoids repeating the same boilerplate in every presentation.
 */
function makePresentation<T extends Record<string, unknown> = Record<string, unknown>>(
  styleFn: (
    progress: number,
    direction: PresentationDirection,
  ) => React.CSSProperties,
): TransitionPresentation<T> {
  const PresentationComponent: React.FC<TransitionPresentationComponentProps<T>> = ({
    children,
    presentationDirection,
    presentationProgress,
    passedProps,
  }) => {
    const style = styleFn(presentationProgress, presentationDirection);

    return React.createElement(
      AbsoluteFill,
      { style, ...passedProps },
      children,
    );
  };

  PresentationComponent.displayName = 'TransitionPresentation';

  return { component: PresentationComponent };
}

// ---------------------------------------------------------------------------
// crossfade – opacity blend between scenes
// ---------------------------------------------------------------------------

export interface CrossfadeOptions {
  /** Whether the exiting scene should also fade out (default true). */
  exitFade?: boolean;
}

/**
 * Crossfade transition. The entering scene fades in from 0 to 1 opacity.
 * Optionally, the exiting scene fades out from 1 to 0.
 */
export function crossfade(opts?: CrossfadeOptions): TransitionPresentation {
  const exitFade = opts?.exitFade ?? true;

  return makePresentation((progress, direction) => {
    if (direction === 'entering') {
      return { opacity: interpolate(progress, [0, 1], [0, 1]) };
    }
    // exiting
    if (exitFade) {
      return { opacity: interpolate(progress, [0, 1], [1, 0]) };
    }
    return {};
  });
}

// ---------------------------------------------------------------------------
// slide – directional slide
// ---------------------------------------------------------------------------

export type SlideDirection = 'left' | 'right' | 'up' | 'down';

export interface SlideOptions {
  direction?: SlideDirection;
}

/**
 * Slide transition. The entering scene slides in from the given direction.
 * The exiting scene remains stationary.
 */
export function slide(opts?: SlideOptions): TransitionPresentation {
  const direction = opts?.direction ?? 'left';

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      return {};
    }

    const remaining = interpolate(progress, [0, 1], [100, 0]);

    const translateMap: Record<SlideDirection, string> = {
      left: `translateX(${remaining}%)`,
      right: `translateX(${-remaining}%)`,
      up: `translateY(${remaining}%)`,
      down: `translateY(${-remaining}%)`,
    };

    return { transform: translateMap[direction] };
  });
}

// ---------------------------------------------------------------------------
// push – push previous scene out while new scene comes in
// ---------------------------------------------------------------------------

export interface PushOptions {
  direction?: SlideDirection;
}

/**
 * Push transition. The entering scene pushes the exiting scene out.
 * Both scenes translate simultaneously.
 */
export function push(opts?: PushOptions): TransitionPresentation {
  const direction = opts?.direction ?? 'left';

  return makePresentation((progress, presentationDirection) => {
    const entering = presentationDirection === 'entering';

    // For enter: slide from +100% to 0
    // For exit:  slide from 0 to -100%
    const value = entering
      ? interpolate(progress, [0, 1], [100, 0])
      : interpolate(progress, [0, 1], [0, -100]);

    const translateMap: Record<SlideDirection, string> = {
      left: `translateX(${value}%)`,
      right: `translateX(${-value}%)`,
      up: `translateY(${value}%)`,
      down: `translateY(${-value}%)`,
    };

    return { transform: translateMap[direction] };
  });
}

// ---------------------------------------------------------------------------
// wipe – directional wipe using clip-path
// ---------------------------------------------------------------------------

export interface WipeOptions {
  direction?: SlideDirection;
}

/**
 * Wipe transition. A clip-path rectangle reveals the entering scene from
 * the specified direction.
 */
export function wipe(opts?: WipeOptions): TransitionPresentation {
  const direction = opts?.direction ?? 'left';

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      return {};
    }

    // Build inset values: top right bottom left
    // inset(0 0 0 0) = fully visible
    const p = interpolate(progress, [0, 1], [100, 0]);

    let clipPath: string;
    switch (direction) {
      case 'left':
        // reveal from right to left: clip the left side
        clipPath = `inset(0 0 0 ${p}%)`;
        break;
      case 'right':
        // reveal from left to right: clip the right side
        clipPath = `inset(0 ${p}% 0 0)`;
        break;
      case 'up':
        // reveal from bottom to top: clip the top side
        clipPath = `inset(${p}% 0 0 0)`;
        break;
      case 'down':
        // reveal from top to bottom: clip the bottom side
        clipPath = `inset(0 0 ${p}% 0)`;
        break;
      default:
        clipPath = `inset(0 0 0 ${p}%)`;
    }

    return { clipPath };
  });
}

// ---------------------------------------------------------------------------
// iris – circular reveal using clip-path circle()
// ---------------------------------------------------------------------------

export interface IrisOptions {
  /** Whether to open (reveal) or close. Default: 'open'. */
  mode?: 'open' | 'close';
}

/**
 * Iris transition. A circular clip-path grows (or shrinks) to reveal
 * the entering scene.
 */
export function iris(opts?: IrisOptions): TransitionPresentation {
  const mode = opts?.mode ?? 'open';

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      return {};
    }

    // circle radius goes from 0% to ~72% (diagonal-safe for a 16:9 frame)
    const maxRadius = 72;
    const radius =
      mode === 'open'
        ? interpolate(progress, [0, 1], [0, maxRadius])
        : interpolate(progress, [0, 1], [maxRadius, 0]);

    return {
      clipPath: `circle(${radius}% at 50% 50%)`,
    };
  });
}

// ---------------------------------------------------------------------------
// zoom – zoom in/out transition
// ---------------------------------------------------------------------------

export interface ZoomOptions {
  /** 'in' zooms from small to full, 'out' zooms from large to full. Default: 'in'. */
  mode?: 'in' | 'out';
  /** Maximum scale factor at the extreme end. Default: 1.5. */
  scale?: number;
}

/**
 * Zoom transition. The entering scene scales from a small/large size to
 * its natural size, optionally fading in.
 */
export function zoom(opts?: ZoomOptions): TransitionPresentation {
  const mode = opts?.mode ?? 'in';
  const maxScale = opts?.scale ?? 1.5;

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      return {};
    }

    const scale =
      mode === 'in'
        ? interpolate(progress, [0, 1], [0.01, 1])
        : interpolate(progress, [0, 1], [maxScale, 1]);

    const opacity = interpolate(progress, [0, 0.5], [0, 1], {
      extrapolateRight: 'clamp',
    });

    return {
      transform: `scale(${scale})`,
      opacity,
    };
  });
}

// ---------------------------------------------------------------------------
// blur – blur transition
// ---------------------------------------------------------------------------

export interface BlurOptions {
  /** Maximum blur radius in pixels. Default: 20. */
  blurRadius?: number;
}

/**
 * Blur transition. The entering scene starts blurred and sharpens as it
 * fades in.
 */
export function blur(opts?: BlurOptions): TransitionPresentation {
  const blurRadius = opts?.blurRadius ?? 20;

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      const exitBlur = interpolate(progress, [0, 1], [0, blurRadius]);
      const exitOpacity = interpolate(progress, [0.5, 1], [1, 0], {
        extrapolateLeft: 'clamp',
      });
      return {
        filter: `blur(${exitBlur}px)`,
        opacity: exitOpacity,
      };
    }

    // entering
    const enterBlur = interpolate(progress, [0, 1], [blurRadius, 0]);
    const enterOpacity = interpolate(progress, [0, 0.5], [0, 1], {
      extrapolateRight: 'clamp',
    });

    return {
      filter: `blur(${enterBlur}px)`,
      opacity: enterOpacity,
    };
  });
}

// ---------------------------------------------------------------------------
// flip – card flip on Y axis using perspective/rotateY
// ---------------------------------------------------------------------------

export interface FlipOptions {
  /** Perspective distance in pixels. Default: 1200. */
  perspective?: number;
  /** Flip direction: 'left' or 'right'. Default: 'left'. */
  direction?: 'left' | 'right';
}

/**
 * Flip transition. A 3D card flip around the Y axis. The exiting scene
 * rotates away and the entering scene rotates into view.
 */
export function flip(opts?: FlipOptions): TransitionPresentation {
  const perspective = opts?.perspective ?? 1200;
  const flipDirection = opts?.direction ?? 'left';
  const sign = flipDirection === 'left' ? 1 : -1;

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      // Rotate from 0 to 90deg (first half of the flip)
      const rotation = interpolate(progress, [0, 1], [0, 90 * sign]);
      const opacity = interpolate(progress, [0, 0.8], [1, 0], {
        extrapolateRight: 'clamp',
      });

      return {
        transform: `perspective(${perspective}px) rotateY(${rotation}deg)`,
        backfaceVisibility: 'hidden' as const,
        opacity,
      };
    }

    // entering: rotate from -90 to 0
    const rotation = interpolate(progress, [0, 1], [-90 * sign, 0]);
    const opacity = interpolate(progress, [0.2, 1], [0, 1], {
      extrapolateLeft: 'clamp',
    });

    return {
      transform: `perspective(${perspective}px) rotateY(${rotation}deg)`,
      backfaceVisibility: 'hidden' as const,
      opacity,
    };
  });
}

// ---------------------------------------------------------------------------
// dissolve – random pixel dissolve using SVG filter
// ---------------------------------------------------------------------------

export interface DissolveOptions {
  /** Grain density. Default: 200. */
  grain?: number;
}

/**
 * Dissolve transition. Uses contrast ramping to create a grainy dissolve
 * effect. The exiting scene dissolves away while the entering scene
 * dissolves in.
 */
export function dissolve(opts?: DissolveOptions): TransitionPresentation {
  const grain = opts?.grain ?? 200;

  return makePresentation((progress, direction) => {
    if (direction === 'exiting') {
      return {
        opacity: interpolate(progress, [0, 1], [1, 0]),
        filter: `contrast(${interpolate(progress, [0.3, 1], [1, 50], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
      };
    }
    return {
      opacity: interpolate(progress, [0, 1], [0, 1]),
      filter: `contrast(${interpolate(progress, [0, 0.7], [50, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
    };
  });
}

// ---------------------------------------------------------------------------
// glitch – digital glitch effect with RGB split
// ---------------------------------------------------------------------------

export interface GlitchOptions {
  /** Intensity of the glitch offset in pixels. Default: 10. */
  intensity?: number;
}

/**
 * Glitch transition. Creates a digital glitch effect with horizontal offset
 * and hue rotation. The exiting scene glitches out while the entering
 * scene glitches in.
 */
export function glitch(opts?: GlitchOptions): TransitionPresentation {
  const intensity = opts?.intensity ?? 10;

  return makePresentation((progress, direction) => {
    if (direction === 'exiting') {
      const offset = interpolate(progress, [0, 0.5, 1], [0, intensity, 0]);
      return {
        opacity: interpolate(progress, [0.5, 1], [1, 0], { extrapolateLeft: 'clamp' }),
        transform: `translateX(${offset}px)`,
        filter: `hue-rotate(${interpolate(progress, [0, 0.5, 1], [0, 90, 0])}deg)`,
      };
    }
    const offset = interpolate(progress, [0, 0.5, 1], [0, -intensity, 0]);
    return {
      opacity: interpolate(progress, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
      transform: `translateX(${offset}px)`,
      filter: `hue-rotate(${interpolate(progress, [0, 0.5, 1], [0, -90, 0])}deg)`,
    };
  });
}

// ---------------------------------------------------------------------------
// pixelate – pixelation transition using CSS filter trick
// ---------------------------------------------------------------------------

export interface PixelateOptions {
  /** Maximum pixel size at peak. Default: 20. */
  maxPixels?: number;
}

/**
 * Pixelate transition. Scales down then back up with pixelated image
 * rendering to create a retro pixelation effect between scenes.
 */
export function pixelate(opts?: PixelateOptions): TransitionPresentation {
  const maxPx = opts?.maxPixels ?? 20;

  return makePresentation((progress, direction) => {
    if (direction === 'exiting') {
      // Scale down then back up creates a pixelated look
      const scaleDown = interpolate(progress, [0, 0.5], [1, 1 / maxPx], {
        extrapolateRight: 'clamp',
      });
      return {
        imageRendering: 'pixelated' as any,
        transform: `scale(${1 / scaleDown})`,
        transformOrigin: 'center center',
        opacity: interpolate(progress, [0.5, 1], [1, 0], { extrapolateLeft: 'clamp' }),
      };
    }
    const scaleDown = interpolate(progress, [0.5, 1], [1 / maxPx, 1], {
      extrapolateLeft: 'clamp',
    });
    return {
      imageRendering: 'pixelated' as any,
      transform: `scale(${1 / scaleDown})`,
      transformOrigin: 'center center',
      opacity: interpolate(progress, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
    };
  });
}

// ---------------------------------------------------------------------------
// curtain – curtain wipe with two halves splitting apart
// ---------------------------------------------------------------------------

export interface CurtainOptions {
  /** Split direction. Default: 'horizontal'. */
  direction?: 'horizontal' | 'vertical';
}

/**
 * Curtain transition. The exiting scene splits in half (horizontally or
 * vertically) and the two halves slide apart to reveal the entering scene.
 */
export function curtain(opts?: CurtainOptions): TransitionPresentation {
  const dir = opts?.direction ?? 'horizontal';

  return makePresentation((progress, presentationDirection) => {
    if (presentationDirection === 'exiting') {
      // Two-half split using clip-path
      const offset = interpolate(progress, [0, 1], [0, 50]);
      if (dir === 'horizontal') {
        return { clipPath: `inset(0 ${offset}% 0 ${offset}%)` };
      }
      return { clipPath: `inset(${offset}% 0 ${offset}% 0)` };
    }
    return {
      opacity: interpolate(progress, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
    };
  });
}

// ---------------------------------------------------------------------------
// rotate3d – 3D rotation transition around configurable axis
// ---------------------------------------------------------------------------

export interface Rotate3dOptions {
  /** Rotation axis. Default: 'y'. */
  axis?: 'x' | 'y';
  /** Perspective in px. Default: 1000. */
  perspective?: number;
  /** Rotation degrees. Default: 90. */
  degrees?: number;
}

/**
 * 3D rotation transition. The exiting scene rotates away around the
 * specified axis while the entering scene rotates in from the opposite
 * direction with perspective depth.
 */
export function rotate3d(opts?: Rotate3dOptions): TransitionPresentation {
  const axis = opts?.axis ?? 'y';
  const perspective = opts?.perspective ?? 1000;
  const degrees = opts?.degrees ?? 90;

  return makePresentation((progress, direction) => {
    const rotateAxis = axis === 'y' ? 'rotateY' : 'rotateX';

    if (direction === 'exiting') {
      const rotation = interpolate(progress, [0, 1], [0, degrees]);
      return {
        transform: `perspective(${perspective}px) ${rotateAxis}(${rotation}deg)`,
        opacity: interpolate(progress, [0, 0.5], [1, 0], { extrapolateRight: 'clamp' }),
        backfaceVisibility: 'hidden' as const,
      };
    }

    const rotation = interpolate(progress, [0, 1], [-degrees, 0]);
    return {
      transform: `perspective(${perspective}px) ${rotateAxis}(${rotation}deg)`,
      opacity: interpolate(progress, [0.5, 1], [0, 1], { extrapolateLeft: 'clamp' }),
      backfaceVisibility: 'hidden' as const,
    };
  });
}

// ---------------------------------------------------------------------------
// morph – scale + blur morph transition
// ---------------------------------------------------------------------------

export interface MorphOptions {
  /** Blur radius at peak. Default: 15. */
  blurAmount?: number;
  /** Scale at peak. Default: 1.1. */
  scale?: number;
}

/**
 * Morph transition. Combines scaling and blur to create a smooth morphing
 * effect. The exiting scene scales up and blurs out while the entering
 * scene scales down from large and sharpens.
 */
export function morph(opts?: MorphOptions): TransitionPresentation {
  const blurAmount = opts?.blurAmount ?? 15;
  const peakScale = opts?.scale ?? 1.1;

  return makePresentation((progress, direction) => {
    if (direction === 'exiting') {
      const scale = interpolate(progress, [0, 0.5, 1], [1, peakScale, peakScale]);
      const blur = interpolate(progress, [0, 1], [0, blurAmount]);
      return {
        transform: `scale(${scale})`,
        filter: `blur(${blur}px)`,
        opacity: interpolate(progress, [0.5, 1], [1, 0], { extrapolateLeft: 'clamp' }),
      };
    }
    const scale = interpolate(progress, [0, 0.5, 1], [peakScale, peakScale, 1]);
    const blur = interpolate(progress, [0, 1], [blurAmount, 0]);
    return {
      transform: `scale(${scale})`,
      filter: `blur(${blur}px)`,
      opacity: interpolate(progress, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
    };
  });
}
