import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface SubtitleEntry {
  /** The text to display */
  text: string;
  /** Frame at which this subtitle appears */
  startFrame: number;
  /** Frame at which this subtitle disappears */
  endFrame: number;
}

export type SubtitleStyle = 'standard' | 'karaoke' | 'pop';
export type SubtitlePosition = 'bottom' | 'top' | 'center';
export type SubtitleAnimation = 'fade' | 'slide' | 'pop' | 'none';

export interface SubtitleProps {
  /** Array of timed subtitle entries */
  entries: SubtitleEntry[];
  /** Visual style preset */
  style?: SubtitleStyle;
  /** Vertical position on screen */
  position?: SubtitlePosition;
  /** Font size in pixels */
  fontSize?: number;
  /** Font family */
  fontFamily?: string;
  /** Text color */
  color?: string;
  /** Background color behind text */
  backgroundColor?: string;
  /** Background opacity (0-1) */
  backgroundOpacity?: number;
  /** Entry/exit animation type */
  animation?: SubtitleAnimation;
  /** Animation duration in frames */
  animationDuration?: number;
  /** Additional CSS styles for the text */
  textStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

const POSITION_STYLES: Record<SubtitlePosition, React.CSSProperties> = {
  bottom: {
    position: 'absolute',
    bottom: '10%',
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'center',
  },
  top: {
    position: 'absolute',
    top: '10%',
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'center',
  },
  center: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    transform: 'translateY(-50%)',
    display: 'flex',
    justifyContent: 'center',
  },
};

/**
 * Computes animation styles for subtitle entry/exit.
 */
function getAnimationStyles(
  frame: number,
  entry: SubtitleEntry,
  animation: SubtitleAnimation,
  animationDuration: number,
): React.CSSProperties {
  if (animation === 'none') {
    return { opacity: 1 };
  }

  const fadeInEnd = entry.startFrame + animationDuration;
  const fadeOutStart = entry.endFrame - animationDuration;

  // Entry animation progress (0 -> 1)
  const entryProgress = interpolate(
    frame,
    [entry.startFrame, fadeInEnd],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Exit animation progress (1 -> 0)
  const exitProgress = interpolate(
    frame,
    [fadeOutStart, entry.endFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // Combined progress: entry drives in, exit drives out
  const progress = Math.min(entryProgress, exitProgress);

  switch (animation) {
    case 'fade':
      return { opacity: progress };

    case 'slide': {
      const y = interpolate(entryProgress, [0, 1], [20, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });
      const exitY = interpolate(exitProgress, [1, 0], [0, -20], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.in(Easing.cubic),
      });
      const translateY = frame < fadeOutStart ? y : exitY;
      return {
        opacity: progress,
        transform: `translateY(${translateY}px)`,
      };
    }

    case 'pop': {
      const scale = interpolate(entryProgress, [0, 1], [0.5, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.back(1.5)),
      });
      const exitScale = interpolate(exitProgress, [1, 0], [1, 0.8], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const currentScale = frame < fadeOutStart ? scale : exitScale;
      return {
        opacity: progress,
        transform: `scale(${currentScale})`,
      };
    }

    default:
      return { opacity: 1 };
  }
}

/**
 * Renders karaoke-style text where words highlight progressively
 * across the duration of the subtitle entry.
 */
function renderKaraokeText(
  text: string,
  frame: number,
  entry: SubtitleEntry,
  color: string,
  highlightColor: string,
): React.ReactNode {
  const words = text.split(/\s+/);
  const totalDuration = entry.endFrame - entry.startFrame;
  const wordDuration = totalDuration / words.length;

  return (
    <span>
      {words.map((word, i) => {
        const wordStart = entry.startFrame + i * wordDuration;
        const wordEnd = wordStart + wordDuration;
        const progress = interpolate(frame, [wordStart, wordEnd], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const isActive = progress > 0;
        const isComplete = progress >= 1;

        return (
          <span key={`${i}-${word}`}>
            <span
              style={{
                color: isActive ? highlightColor : color,
                fontWeight: isActive && !isComplete ? 700 : undefined,
                transition: 'color 0.05s',
              }}
            >
              {word}
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Animated subtitle/caption component for Remotion video.
 *
 * Shows timed subtitle entries based on the current frame, with support
 * for different animation styles (fade, slide, pop) and display modes
 * (standard, karaoke, pop).
 *
 * @example
 * <Subtitle
 *   entries={[
 *     { text: 'Hello world', startFrame: 0, endFrame: 60 },
 *     { text: 'Welcome to the show', startFrame: 70, endFrame: 130 },
 *   ]}
 *   animation="fade"
 *   position="bottom"
 * />
 */
export const Subtitle: React.FC<SubtitleProps> = ({
  entries,
  style: subtitleStyle = 'standard',
  position = 'bottom',
  fontSize = 32,
  fontFamily,
  color = '#ffffff',
  backgroundColor = '#000000',
  backgroundOpacity = 0.6,
  animation = 'fade',
  animationDuration = 8,
  textStyle,
  className,
}) => {
  const frame = useCurrentFrame();

  // Find the currently active entry
  const activeEntry = entries.find(
    (entry) => frame >= entry.startFrame && frame < entry.endFrame,
  );

  if (!activeEntry) {
    return null;
  }

  const animStyles = getAnimationStyles(frame, activeEntry, animation, animationDuration);

  // Parse background color to rgba
  const bgR = parseInt(backgroundColor.slice(1, 3), 16) || 0;
  const bgG = parseInt(backgroundColor.slice(3, 5), 16) || 0;
  const bgB = parseInt(backgroundColor.slice(5, 7), 16) || 0;
  const bgColor = `rgba(${bgR}, ${bgG}, ${bgB}, ${backgroundOpacity})`;

  const positionStyle = POSITION_STYLES[position];

  const containerStyle: React.CSSProperties = {
    ...positionStyle,
    pointerEvents: 'none',
  };

  const highlightColor = subtitleStyle === 'karaoke' ? '#FFD700' : color;

  const textContainerStyle: React.CSSProperties = {
    fontSize,
    fontFamily: fontFamily ?? 'sans-serif',
    color,
    backgroundColor: bgColor,
    padding: '8px 16px',
    borderRadius: 4,
    textAlign: 'center',
    maxWidth: '80%',
    lineHeight: 1.4,
    ...animStyles,
    ...(subtitleStyle === 'pop'
      ? {
          fontWeight: 700,
          textTransform: 'uppercase' as const,
          letterSpacing: 2,
        }
      : {}),
    ...textStyle,
  };

  return (
    <div style={containerStyle} className={className}>
      <div style={textContainerStyle}>
        {subtitleStyle === 'karaoke'
          ? renderKaraokeText(activeEntry.text, frame, activeEntry, color, highlightColor)
          : activeEntry.text}
      </div>
    </div>
  );
};
