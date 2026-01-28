import React from 'react';

/** Anchor points for positioning shortcuts */
export type Anchor =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface PositionedProps {
  /** Distance from the top edge */
  top?: string | number;
  /** Distance from the right edge */
  right?: string | number;
  /** Distance from the bottom edge */
  bottom?: string | number;
  /** Distance from the left edge */
  left?: string | number;
  /** Named anchor point (convenience shorthand for top/right/bottom/left) */
  anchor?: Anchor;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  children?: React.ReactNode;
}

/**
 * Resolves an anchor name to position + transform values.
 */
function resolveAnchor(anchor: Anchor): React.CSSProperties {
  switch (anchor) {
    case 'top-left':
      return { top: 0, left: 0 };
    case 'top-center':
      return { top: 0, left: '50%', transform: 'translateX(-50%)' };
    case 'top-right':
      return { top: 0, right: 0 };
    case 'center-left':
      return { top: '50%', left: 0, transform: 'translateY(-50%)' };
    case 'center':
      return {
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      };
    case 'center-right':
      return { top: '50%', right: 0, transform: 'translateY(-50%)' };
    case 'bottom-left':
      return { bottom: 0, left: 0 };
    case 'bottom-center':
      return { bottom: 0, left: '50%', transform: 'translateX(-50%)' };
    case 'bottom-right':
      return { bottom: 0, right: 0 };
    default:
      return {};
  }
}

/**
 * Absolute positioning component.
 *
 * Places children at a specific position within a positioned parent.
 * Use explicit `top`/`right`/`bottom`/`left` props for pixel-level
 * control, or the `anchor` shorthand for common positions (e.g. 'center',
 * 'top-right', 'bottom-left'). Anchor values include automatic centering
 * transforms.
 */
export const Positioned: React.FC<PositionedProps> = ({
  top,
  right,
  bottom,
  left,
  anchor,
  style,
  className,
  children,
}) => {
  const anchorStyles = anchor ? resolveAnchor(anchor) : {};

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    ...anchorStyles,
    // Explicit props override anchor defaults
    ...(top !== undefined ? { top } : {}),
    ...(right !== undefined ? { right } : {}),
    ...(bottom !== undefined ? { bottom } : {}),
    ...(left !== undefined ? { left } : {}),
    ...style,
  };

  return (
    <div className={className} style={containerStyle}>
      {children}
    </div>
  );
};
