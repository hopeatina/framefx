import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface WordHighlightProps {
  /** The text to display and highlight word-by-word */
  text: string;
  /** Color for the currently highlighted word */
  highlightColor?: string;
  /** Color for non-highlighted words */
  baseColor?: string;
  /** Total animation duration in frames */
  duration?: number;
  /** Delay before animation starts in frames */
  delay?: number;
  /** Stagger between word highlights in frames (auto-calculated if omitted) */
  stagger?: number;
  /** Font size in pixels */
  fontSize?: number;
  /** Font weight */
  fontWeight?: number | string;
  /** Font family */
  fontFamily?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

/**
 * Karaoke-style word highlighting component.
 *
 * Highlights words one at a time in sequence, creating a karaoke
 * or teleprompter-style reading effect. Each word transitions from
 * the base color to the highlight color as the animation progresses.
 *
 * @example
 * <WordHighlight
 *   text="This is a karaoke style text"
 *   highlightColor="#FFD700"
 *   baseColor="#666666"
 *   duration={90}
 * />
 */
export const WordHighlight: React.FC<WordHighlightProps> = ({
  text,
  highlightColor = '#FFD700',
  baseColor = 'rgba(255, 255, 255, 0.4)',
  duration = 60,
  delay = 0,
  stagger,
  fontSize = 32,
  fontWeight = 400,
  fontFamily,
  style,
  className,
}) => {
  const frame = useCurrentFrame();

  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  if (wordCount === 0) {
    return null;
  }

  // Auto-calculate stagger if not provided: spread evenly across duration
  const staggerFrames = stagger ?? Math.max(1, Math.floor(duration / wordCount));

  // Per-word transition duration (how long the highlight transition takes)
  const transitionDuration = Math.max(1, Math.floor(staggerFrames * 0.8));

  const containerStyle: React.CSSProperties = {
    fontSize,
    fontWeight,
    fontFamily,
    lineHeight: 1.4,
    ...style,
  };

  return (
    <div style={containerStyle} className={className}>
      {words.map((word, index) => {
        const wordStart = delay + index * staggerFrames;

        // Progress of this word's highlight (0 = base, 1 = fully highlighted)
        const progress = interpolate(
          frame,
          [wordStart, wordStart + transitionDuration],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          },
        );

        // Scale pulse when word activates
        const scale = interpolate(
          frame,
          [wordStart, wordStart + transitionDuration * 0.5, wordStart + transitionDuration],
          [1, 1.05, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          },
        );

        const isHighlighted = progress > 0;

        const wordStyle: React.CSSProperties = {
          display: 'inline-block',
          color: isHighlighted ? highlightColor : baseColor,
          transform: `scale(${scale})`,
          transformOrigin: 'center bottom',
          transition: 'color 0.05s',
          marginRight: index < wordCount - 1 ? '0.3em' : 0,
        };

        return (
          <span key={`${index}-${word}`} style={wordStyle}>
            {word}
          </span>
        );
      })}
    </div>
  );
};
