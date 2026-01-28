import React from 'react';
import { AbsoluteFill, Img, Video } from 'remotion';

export type BackgroundFit = 'cover' | 'contain' | 'fill';

export interface BackgroundProps {
  /** Source URL for the background media (image or video) */
  src: string;
  /** How the media should fit the container. Default: 'cover' */
  fit?: BackgroundFit;
  /** CSS blur filter value in pixels. Default: 0 */
  blur?: number;
  /** Darken the background (0-1). Applied as a black overlay. Default: 0 */
  darken?: number;
  /** Lighten the background (0-1). Applied as a white overlay. Default: 0 */
  lighten?: number;
  /** Additional inline styles on the outer container */
  style?: React.CSSProperties;
  /** Child elements rendered on top of the background */
  children?: React.ReactNode;
}

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.mkv'];

function isVideo(src: string): boolean {
  const lower = src.toLowerCase().split('?')[0];
  return VIDEO_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function fitToObjectFit(fit: BackgroundFit): React.CSSProperties['objectFit'] {
  switch (fit) {
    case 'cover':
      return 'cover';
    case 'contain':
      return 'contain';
    case 'fill':
      return 'fill';
    default:
      return 'cover';
  }
}

/**
 * Background component for video or image backgrounds.
 *
 * Automatically selects Remotion's `<Video>` or `<Img>` based on file extension.
 * Supports blur, darken, and lighten post-processing via CSS.
 */
export const Background: React.FC<BackgroundProps> = ({
  src,
  fit = 'cover',
  blur = 0,
  darken = 0,
  lighten = 0,
  style,
  children,
}) => {
  const objectFit = fitToObjectFit(fit);

  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit,
    ...(blur > 0 ? { filter: `blur(${blur}px)` } : {}),
  };

  return (
    <AbsoluteFill style={style}>
      {/* Media layer */}
      <AbsoluteFill>
        {isVideo(src) ? (
          <Video src={src} style={mediaStyle} />
        ) : (
          <Img src={src} style={mediaStyle} />
        )}
      </AbsoluteFill>

      {/* Darken overlay */}
      {darken > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#000000',
            opacity: darken,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Lighten overlay */}
      {lighten > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#ffffff',
            opacity: lighten,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Children rendered above the background */}
      {children}
    </AbsoluteFill>
  );
};
