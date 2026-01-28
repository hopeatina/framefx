import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import {
  useTokens,
  resolveStagger,
  resolveDuration,
} from '@framefx/core';
import type { StaggerToken, DurationToken } from '@framefx/core';

export type AnimatedTextAnimation = 'typewriter' | 'fade' | 'slide' | 'blur';

export interface AnimatedTextProps {
  /** Animation type */
  animation?: AnimatedTextAnimation;
  /** Stagger delay between characters (token or frame count) */
  stagger?: StaggerToken | number;
  /** Show a blinking cursor at the end */
  cursor?: boolean;
  /** Total animation duration (token or frame count) */
  duration?: DurationToken | number;
  /** Delay before animation starts in frames */
  delay?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Text content (string) */
  children: string;
}

/**
 * Character-by-character animated text.
 *
 * Splits the provided text into individual characters and applies
 * staggered animation to each one. Supports typewriter, fade, slide,
 * and blur animation modes.
 */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  animation = 'typewriter',
  stagger = 'tight',
  cursor = false,
  duration,
  delay = 0,
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tokens = useTokens();

  const staggerFrames = resolveStagger(stagger, tokens);
  const totalDuration = resolveDuration(duration, tokens, 'normal');

  const characters = children.split('');
  const totalChars = characters.length;

  // Each character's animation duration
  const charDuration = Math.max(
    1,
    totalDuration - staggerFrames * (totalChars - 1),
  );

  const getCharProgress = (index: number): number => {
    const charStart = delay + index * staggerFrames;
    return interpolate(frame, [charStart, charStart + charDuration], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  };

  const getCharStyle = (
    index: number,
  ): React.CSSProperties => {
    const progress = getCharProgress(index);

    switch (animation) {
      case 'typewriter':
        return {
          opacity: progress > 0 ? 1 : 0,
          display: 'inline-block',
        };

      case 'fade':
        return {
          opacity: progress,
          display: 'inline-block',
        };

      case 'slide': {
        const y = interpolate(progress, [0, 1], [20, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          opacity: progress,
          transform: `translateY(${y}px)`,
          display: 'inline-block',
        };
      }

      case 'blur': {
        const blur = interpolate(progress, [0, 1], [8, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          opacity: progress,
          filter: `blur(${blur}px)`,
          display: 'inline-block',
        };
      }

      default:
        return { display: 'inline-block' };
    }
  };

  // Cursor blink: toggles every 0.5 seconds
  const cursorVisible = cursor && Math.floor(frame / (fps * 0.5)) % 2 === 0;

  // Cursor should appear after last revealed character
  const lastCharStart = delay + (totalChars - 1) * staggerFrames;
  const showCursor = cursor && frame >= delay;

  const containerStyle: React.CSSProperties = {
    display: 'inline-block',
    whiteSpace: 'pre-wrap',
    ...style,
  };

  return (
    <span style={containerStyle} className={className}>
      {characters.map((char, index) => (
        <span
          key={`${index}-${char}`}
          style={getCharStyle(index)}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
      {showCursor && (
        <span
          style={{
            opacity: cursorVisible ? 1 : 0,
            display: 'inline-block',
            width: '2px',
            height: '1em',
            backgroundColor: 'currentColor',
            marginLeft: '2px',
            verticalAlign: 'text-bottom',
          }}
        />
      )}
    </span>
  );
};
