import React from 'react';
import { useCurrentFrame } from 'remotion';
import { useTokens } from '@framefx/core';

/** Named intensity levels for noise/grain */
export type NoiseIntensity = 'subtle' | 'film' | 'gritty' | 'heavy';

export interface NoiseProps {
  /** Noise intensity as a named token or a numeric opacity (0-1) */
  intensity?: NoiseIntensity | number;
  /** Animate the grain pattern over time. Default: true */
  animated?: boolean;
  /** Seed for deterministic pseudo-random pattern. Default: 42 */
  seed?: number;
  /** Override opacity directly (0-1) */
  opacity?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Child elements rendered beneath the noise overlay */
  children?: React.ReactNode;
}

/**
 * Film grain / noise overlay.
 *
 * Renders an SVG filter-based noise pattern on top of children.
 * When `animated` is true the noise seed shifts each frame,
 * producing an organic, film-like grain flicker.
 */
export const Noise: React.FC<NoiseProps> = ({
  intensity = 'film',
  animated = true,
  seed = 42,
  opacity: opacityProp,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  // Resolve intensity to a numeric opacity value
  const resolvedOpacity =
    opacityProp ??
    (typeof intensity === 'number'
      ? intensity
      : tokens.fx.grain[intensity]);

  // Compute an animated seed offset so each frame shows different grain
  const animatedSeed = animated ? seed + frame : seed;

  // Create a unique filter ID to avoid collisions when multiple Noise
  // components are rendered in the same composition
  const filterId = `framefx-noise-${seed}`;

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

      {/* SVG filter definition (zero-size, off-screen) */}
      <svg
        style={{ position: 'absolute', width: 0, height: 0 }}
        aria-hidden="true"
      >
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves={3}
              seed={animatedSeed}
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="saturate"
              values="0"
              in="noise"
              result="mono"
            />
          </filter>
        </defs>
      </svg>

      {/* Overlay that applies the noise filter */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: resolvedOpacity,
          filter: `url(#${filterId})`,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
