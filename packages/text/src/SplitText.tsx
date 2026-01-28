import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import {
  useTokens,
  resolveStagger,
  resolveDuration,
} from '@framefx/core';
import type { StaggerToken, DurationToken } from '@framefx/core';

export type SplitBy = 'char' | 'word' | 'line';
export type SplitAnimation = 'fade-up' | 'fade' | 'slide' | 'scale';

export interface SplitTextProps {
  /** How to split the text */
  by?: SplitBy;
  /** Animation type for each segment */
  animation?: SplitAnimation;
  /** Stagger delay between segments (token or frame count) */
  stagger?: StaggerToken | number;
  /** Animation duration per segment (token or frame count) */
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

function splitText(text: string, by: SplitBy): string[] {
  switch (by) {
    case 'char':
      return text.split('');
    case 'word':
      return text.split(/(\s+)/).filter(Boolean);
    case 'line':
      return text.split('\n');
  }
}

/**
 * Word/line split animation component.
 *
 * Splits text by character, word, or line, then applies
 * staggered animation to each segment independently.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  by = 'word',
  animation = 'fade-up',
  stagger = 'normal',
  duration,
  delay = 0,
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const staggerFrames = resolveStagger(stagger, tokens);
  const segmentDuration = resolveDuration(duration, tokens, 'fast');
  const segments = splitText(children, by);

  const getSegmentStyle = (index: number): React.CSSProperties => {
    const segStart = delay + index * staggerFrames;
    const progress = interpolate(
      frame,
      [segStart, segStart + segmentDuration],
      [0, 1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      },
    );

    const baseStyle: React.CSSProperties = {
      display: by === 'line' ? 'block' : 'inline-block',
    };

    switch (animation) {
      case 'fade':
        return {
          ...baseStyle,
          opacity: progress,
        };

      case 'fade-up': {
        const y = interpolate(progress, [0, 1], [30, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          ...baseStyle,
          opacity: progress,
          transform: `translateY(${y}px)`,
        };
      }

      case 'slide': {
        const x = interpolate(progress, [0, 1], [-40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          ...baseStyle,
          opacity: progress,
          transform: `translateX(${x}px)`,
        };
      }

      case 'scale': {
        const scale = interpolate(progress, [0, 1], [0.5, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          ...baseStyle,
          opacity: progress,
          transform: `scale(${scale})`,
        };
      }

      default:
        return baseStyle;
    }
  };

  const containerStyle: React.CSSProperties = {
    display: by === 'line' ? 'block' : 'inline',
    whiteSpace: by === 'char' ? 'pre-wrap' : undefined,
    ...style,
  };

  return (
    <span style={containerStyle} className={className}>
      {segments.map((segment, index) => (
        <span
          key={`${index}-${segment}`}
          style={getSegmentStyle(index)}
        >
          {by === 'char' && segment === ' ' ? '\u00A0' : segment}
        </span>
      ))}
    </span>
  );
};
