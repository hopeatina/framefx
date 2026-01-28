import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { isLandscape, isPortrait, isSquare } from './AspectPresets';

export interface ResponsiveLayoutProps {
  /** Default content rendered when no orientation-specific slot matches. */
  children: React.ReactNode;
  /** Content rendered when the composition is landscape (width > height). */
  landscape?: React.ReactNode;
  /** Content rendered when the composition is portrait (height > width). */
  portrait?: React.ReactNode;
  /** Content rendered when the composition is square (width === height). */
  square?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Detects the current composition's aspect ratio via `useVideoConfig()` and
 * renders the matching orientation slot.  Falls back to `children` when no
 * orientation-specific slot is provided.
 */
export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  children,
  landscape,
  portrait,
  square,
  style,
  className,
}) => {
  const { width, height } = useVideoConfig();

  let content: React.ReactNode = children;

  if (isSquare(width, height) && square !== undefined) {
    content = square;
  } else if (isPortrait(width, height) && portrait !== undefined) {
    content = portrait;
  } else if (isLandscape(width, height) && landscape !== undefined) {
    content = landscape;
  }

  return (
    <AbsoluteFill style={style} className={className}>
      {content}
    </AbsoluteFill>
  );
};
