import React from 'react';
import { AbsoluteFill } from 'remotion';

/** Supported aspect ratios */
export type AspectRatio = '16:9' | '9:16' | '1:1' | '4:3';

/** Padding presets for video-safe areas */
export type PaddingPreset = 'none' | 'safe' | 'broadcast';

export interface ContainerProps {
  /** Aspect ratio of the container */
  aspect?: AspectRatio;
  /** Padding preset: none (0%), safe (5%), broadcast (10%) */
  padding?: PaddingPreset;
  /** Whether content should bleed to the edge (ignores padding) */
  bleed?: boolean;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  children?: React.ReactNode;
}

/** Padding percentages for each preset */
const PADDING_MAP: Record<PaddingPreset, string> = {
  none: '0%',
  safe: '5%',
  broadcast: '10%',
};

/** Aspect ratio numeric values */
const ASPECT_MAP: Record<AspectRatio, number> = {
  '16:9': 16 / 9,
  '9:16': 9 / 16,
  '1:1': 1,
  '4:3': 4 / 3,
};

/**
 * Video-safe container component.
 *
 * Provides a full-frame container based on `AbsoluteFill` with optional
 * aspect ratio constraints and video-safe padding presets. Use `bleed`
 * to allow content to extend to the frame edge regardless of padding.
 */
export const Container: React.FC<ContainerProps> = ({
  aspect,
  padding = 'none',
  bleed = false,
  style,
  className,
  children,
}) => {
  const paddingValue = bleed ? '0%' : PADDING_MAP[padding];

  const containerStyle: React.CSSProperties = {
    padding: paddingValue,
    ...(aspect
      ? {
          aspectRatio: ASPECT_MAP[aspect],
          width: '100%',
          height: '100%',
          overflow: 'hidden',
        }
      : {}),
    ...style,
  };

  return (
    <AbsoluteFill className={className} style={containerStyle}>
      {children}
    </AbsoluteFill>
  );
};
