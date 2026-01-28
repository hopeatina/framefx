import { useFade, type FadeOptions } from './useFade';
import { useSlide, type SlideOptions } from './useSlide';
import { useScale, type ScaleOptions } from './useScale';
import { useRotate, type RotateOptions } from './useRotate';
import { useBlur, type BlurOptions } from './useBlur';
import type { DurationToken, EaseToken, CubicBezier } from '../tokens/types';

export interface AnimationResult {
  opacity: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  blur: number;
  style: React.CSSProperties;
}

export interface AnimationOptions {
  fadeIn?: boolean | FadeOptions;
  slideUp?: boolean | SlideOptions;
  slideDown?: boolean | SlideOptions;
  slideLeft?: boolean | SlideOptions;
  slideRight?: boolean | SlideOptions;
  scaleIn?: boolean | ScaleOptions;
  rotateIn?: boolean | RotateOptions;
  blurIn?: boolean | BlurOptions;
  duration?: DurationToken | number;
  delay?: DurationToken | number;
  ease?: EaseToken | CubicBezier;
}

/**
 * Combines multiple animation hooks into a single style result.
 * Handles composition of fade, slide, scale, rotate, and blur.
 */
export function useAnimation(options: AnimationOptions = {}): AnimationResult {
  const { duration, delay, ease } = options;
  const shared = { duration, delay, ease };

  const opacity = options.fadeIn
    ? useFade({
        ...shared,
        ...(typeof options.fadeIn === 'object' ? options.fadeIn : {}),
      })
    : 1;

  const slideDirection = options.slideUp
    ? 'up'
    : options.slideDown
      ? 'down'
      : options.slideLeft
        ? 'left'
        : options.slideRight
          ? 'right'
          : null;

  const slideOpts = options.slideUp || options.slideDown || options.slideLeft || options.slideRight;

  const slide = slideDirection
    ? useSlide({
        direction: slideDirection,
        ...shared,
        ...(typeof slideOpts === 'object' ? slideOpts : {}),
      })
    : { x: 0, y: 0 };

  const scale = options.scaleIn
    ? useScale({
        ...shared,
        ...(typeof options.scaleIn === 'object' ? options.scaleIn : {}),
      })
    : 1;

  const rotate = options.rotateIn
    ? useRotate({
        ...shared,
        ...(typeof options.rotateIn === 'object' ? options.rotateIn : {}),
      })
    : 0;

  const blur = options.blurIn
    ? useBlur({
        ...shared,
        ...(typeof options.blurIn === 'object' ? options.blurIn : {}),
      })
    : 0;

  const transforms: string[] = [];
  if (slide.x !== 0 || slide.y !== 0) {
    transforms.push(`translate(${slide.x}px, ${slide.y}px)`);
  }
  if (scale !== 1) {
    transforms.push(`scale(${scale})`);
  }
  if (rotate !== 0) {
    transforms.push(`rotate(${rotate}deg)`);
  }

  const style: React.CSSProperties = {
    opacity,
    transform: transforms.length > 0 ? transforms.join(' ') : undefined,
    filter: blur > 0 ? `blur(${blur}px)` : undefined,
  };

  return { opacity, x: slide.x, y: slide.y, scale, rotate, blur, style };
}
