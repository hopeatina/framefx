import React from 'react';

export interface VignetteProps {
  /** Vignette strength (0-1). Higher values produce darker edges. Default: 0.5 */
  intensity?: number;
  /** Edge color. Default: 'black' */
  color?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Child elements rendered beneath the vignette overlay */
  children?: React.ReactNode;
}

/**
 * Vignette overlay.
 *
 * Renders a radial gradient from transparent at the center to the
 * specified color at the edges, creating a classic photographic vignette.
 */
export const Vignette: React.FC<VignetteProps> = ({
  intensity = 0.5,
  color = 'black',
  style,
  children,
}) => {
  // Clamp intensity between 0 and 1
  const clampedIntensity = Math.max(0, Math.min(1, intensity));

  // The vignette stop position controls how far the transparent center extends.
  // At intensity 0 the entire overlay is transparent; at 1 the dark edge is tight.
  // We map intensity to a "transparent stop" percentage: lower intensity pushes
  // the transparent region further out (more of the image is visible).
  const transparentStop = Math.round(70 - clampedIntensity * 50);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {children}

      {/* Vignette overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(
            ellipse at center,
            transparent ${transparentStop}%,
            ${color} 100%
          )`,
          opacity: clampedIntensity,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
