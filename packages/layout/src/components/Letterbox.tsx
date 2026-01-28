import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { type AspectPreset, aspectPresets } from './AspectPresets';

export interface LetterboxProps {
  /**
   * The target aspect ratio to fit the content into.
   * Accepts a named preset (`'16:9'`, `'9:16'`, etc.) or a numeric
   * width/height ratio (e.g. `16 / 9`).
   */
  targetAspect: AspectPreset | number;
  /** Background colour for the letterbox / pillarbox bars (default: black). */
  backgroundColor?: string;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

/**
 * Adds letterbox (horizontal bars) or pillarbox (vertical bars) to fit the
 * child content into a different aspect ratio within the current composition.
 */
export const Letterbox: React.FC<LetterboxProps> = ({
  targetAspect,
  backgroundColor = '#000',
  style,
  className,
  children,
}) => {
  const { width, height } = useVideoConfig();

  // Resolve the target ratio to a plain number (width / height).
  const targetRatio =
    typeof targetAspect === 'number'
      ? targetAspect
      : aspectPresets[targetAspect].width / aspectPresets[targetAspect].height;

  const compositionRatio = width / height;

  let contentWidth: number;
  let contentHeight: number;

  if (targetRatio > compositionRatio) {
    // Target is wider than composition -> letterbox (bars top & bottom).
    contentWidth = width;
    contentHeight = width / targetRatio;
  } else {
    // Target is taller than composition -> pillarbox (bars left & right).
    contentHeight = height;
    contentWidth = height * targetRatio;
  }

  const offsetX = (width - contentWidth) / 2;
  const offsetY = (height - contentHeight) / 2;

  return (
    <AbsoluteFill
      style={{ backgroundColor, ...style }}
      className={className}
    >
      <div
        style={{
          position: 'absolute',
          left: offsetX,
          top: offsetY,
          width: contentWidth,
          height: contentHeight,
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
