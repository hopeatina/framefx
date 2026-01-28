import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useAnimation, type AnimationOptions } from '../hooks/useAnimation';
import type {
  DurationToken,
  EaseToken,
  CubicBezier,
  EnterPreset,
  StaggerToken,
} from '../tokens/types';
import { useTokens } from '../context/MographProvider';
import { resolveStagger } from '../tokens/resolve';

export interface MotionProps extends AnimationOptions {
  /** Shorthand enter preset */
  enter?: EnterPreset | AnimationOptions;
  /** Shorthand exit preset (applied relative to end of sequence) */
  exit?: EnterPreset;
  /** Stagger children with a token delay */
  stagger?: StaggerToken | number;
  /** Stagger direction */
  staggerDirection?: 'forward' | 'reverse' | 'center';
  /** Use AbsoluteFill wrapper (default: true) */
  fill?: boolean;
  /** Custom style to merge */
  style?: React.CSSProperties;
  /** Custom className */
  className?: string;
  children: React.ReactNode;
}

function presetToOptions(preset: EnterPreset): AnimationOptions {
  switch (preset) {
    case 'fade':
      return { fadeIn: true };
    case 'fade-up':
      return { fadeIn: true, slideUp: true };
    case 'fade-down':
      return { fadeIn: true, slideDown: true };
    case 'fade-left':
      return { fadeIn: true, slideLeft: true };
    case 'fade-right':
      return { fadeIn: true, slideRight: true };
    case 'slide-up':
      return { slideUp: true };
    case 'slide-down':
      return { slideDown: true };
    case 'slide-left':
      return { slideLeft: true };
    case 'slide-right':
      return { slideRight: true };
    case 'scale':
      return { scaleIn: true };
    case 'scale-fade':
      return { scaleIn: true, fadeIn: true };
    case 'blur':
      return { blurIn: true };
    case 'blur-fade':
      return { blurIn: true, fadeIn: true };
  }
}

/**
 * Universal motion component.
 * Accepts enter presets, individual animation props, or stagger for children.
 *
 * ```tsx
 * <Motion enter="fade-up" duration="enter">
 *   <Content />
 * </Motion>
 * ```
 */
export const Motion: React.FC<MotionProps> = ({
  enter,
  exit: _exit,
  stagger,
  staggerDirection: _staggerDirection,
  fill = true,
  style: customStyle,
  className,
  children,
  ...animationProps
}) => {
  const tokens = useTokens();

  // Resolve enter preset into animation options
  let resolved: AnimationOptions = { ...animationProps };
  if (typeof enter === 'string') {
    resolved = { ...presetToOptions(enter), ...animationProps };
  } else if (typeof enter === 'object') {
    resolved = { ...enter, ...animationProps };
  }

  // If stagger is set, wrap each child with a delayed Motion
  if (stagger !== undefined) {
    const delay = resolveStagger(stagger, tokens);
    const kids = React.Children.toArray(children);

    const Wrapper = fill ? AbsoluteFill : 'div';

    return (
      <Wrapper style={customStyle} className={className}>
        {kids.map((child, i) => (
          <Motion
            key={i}
            {...resolved}
            delay={
              ((typeof resolved.delay === 'number' ? resolved.delay : 0) +
                i * delay) as number
            }
            stagger={undefined}
            fill={fill}
          >
            {child}
          </Motion>
        ))}
      </Wrapper>
    );
  }

  const { style: animStyle } = useAnimation(resolved);

  const mergedStyle: React.CSSProperties = {
    ...animStyle,
    ...customStyle,
  };

  if (fill) {
    return (
      <AbsoluteFill style={mergedStyle} className={className}>
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <div style={mergedStyle} className={className}>
      {children}
    </div>
  );
};
