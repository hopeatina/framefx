import React from 'react';

/** Named motion blur amount */
export type MotionBlurAmount = 'subtle' | 'medium' | 'heavy';

export interface MotionBlurProps {
  /** Direction of the blur in degrees. 0 = horizontal right, 90 = vertical down. Default: 0 */
  angle?: number;
  /** Blur amount as a named level or a numeric px value. Default: 'medium' */
  amount?: MotionBlurAmount | number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Child elements affected by the motion blur */
  children?: React.ReactNode;
}

const AMOUNT_MAP: Record<MotionBlurAmount, number> = {
  subtle: 2,
  medium: 6,
  heavy: 14,
};

/**
 * Simulated motion blur.
 *
 * Applies a CSS `blur()` filter combined with a directional `scaleX`
 * transform to simulate the appearance of motion blur along a given
 * angle. For true directional blur at render time, the element is
 * rotated, blurred, then rotated back using nested wrappers.
 */
export const MotionBlur: React.FC<MotionBlurProps> = ({
  angle = 0,
  amount = 'medium',
  style,
  className,
  children,
}) => {
  const blurPx =
    typeof amount === 'number' ? amount : AMOUNT_MAP[amount];

  // To create a directional blur effect:
  // 1. Rotate the content to align the blur direction horizontally
  // 2. Apply a horizontal-only blur (blur on X via scaleX stretch + standard blur)
  // 3. Rotate back
  //
  // This is achieved with an outer rotation wrapper, a middle blur layer,
  // and an inner counter-rotation wrapper.

  return (
    <div
      className={className}
      style={{
        display: 'inline-block',
        ...style,
      }}
    >
      {/* Outer: rotate to align direction with horizontal axis */}
      <div
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: 'center center',
        }}
      >
        {/* Middle: apply horizontal blur via asymmetric filter trick */}
        <div
          style={{
            filter: `blur(${blurPx}px)`,
            transform: `scaleX(${1 + blurPx * 0.03}) scaleY(${1 / (1 + blurPx * 0.02)})`,
          }}
        >
          {/* Inner: counter-rotate to restore original orientation */}
          <div
            style={{
              transform: `rotate(${-angle}deg)`,
              transformOrigin: 'center center',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
