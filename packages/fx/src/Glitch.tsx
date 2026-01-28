import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';

/** Named intensity levels for glitch */
export type GlitchIntensity = 'subtle' | 'medium' | 'intense';

export interface GlitchProps {
  /** Glitch intensity. Default: 'medium' */
  intensity?: GlitchIntensity;
  /** Frames between glitch triggers. Default: 30 */
  frequency?: number;
  /** Duration of each glitch burst in frames. Default: 4 */
  duration?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Child elements affected by the glitch */
  children?: React.ReactNode;
}

// Intensity -> pixel offset range for channel splitting
const INTENSITY_MAP: Record<GlitchIntensity, number> = {
  subtle: 3,
  medium: 8,
  intense: 16,
};

/**
 * Deterministic pseudo-random number from a seed.
 * Returns a value in [0, 1).
 */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Glitch effect component.
 *
 * Periodically triggers a visual glitch using clip-path slicing and
 * RGB channel offset via colored text-shadow / drop-shadow.
 * All randomness is seeded by the current frame so the effect is
 * deterministic across renders.
 */
export const Glitch: React.FC<GlitchProps> = ({
  intensity = 'medium',
  frequency = 30,
  duration = 4,
  style,
  className,
  children,
}) => {
  const frame = useCurrentFrame();
  const maxOffset = INTENSITY_MAP[intensity];

  // Determine if we are in a glitch window
  const cyclePosition = frame % frequency;
  const isGlitching = cyclePosition < duration;

  // Compute deterministic glitch parameters for this frame
  const glitchStyle = useMemo<React.CSSProperties>(() => {
    if (!isGlitching) {
      return {};
    }

    const seed = frame;
    const r1 = seededRandom(seed);
    const r2 = seededRandom(seed + 1);
    const r3 = seededRandom(seed + 2);
    const r4 = seededRandom(seed + 3);
    const r5 = seededRandom(seed + 4);

    // RGB channel offsets
    const redX = Math.round((r1 - 0.5) * 2 * maxOffset);
    const redY = Math.round((r2 - 0.5) * 2 * (maxOffset * 0.3));
    const blueX = Math.round((r3 - 0.5) * 2 * maxOffset);
    const blueY = Math.round((r4 - 0.5) * 2 * (maxOffset * 0.3));

    // Clip-path horizontal slicing — a random band of the element is shifted
    const sliceTop = Math.round(r5 * 80);
    const sliceHeight = Math.round(10 + r1 * 20);

    return {
      textShadow: [
        `${redX}px ${redY}px 0 rgba(255, 0, 0, 0.7)`,
        `${blueX}px ${blueY}px 0 rgba(0, 0, 255, 0.7)`,
      ].join(', '),
      clipPath: `polygon(
        0% 0%,
        100% 0%,
        100% ${sliceTop}%,
        ${100 + redX}% ${sliceTop}%,
        ${100 + redX}% ${sliceTop + sliceHeight}%,
        100% ${sliceTop + sliceHeight}%,
        100% 100%,
        0% 100%
      )`,
      transform: `translate(${Math.round((r2 - 0.5) * maxOffset * 0.5)}px, 0)`,
    };
  }, [frame, isGlitching, maxOffset]);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        ...style,
        ...glitchStyle,
      }}
    >
      {children}
    </div>
  );
};
