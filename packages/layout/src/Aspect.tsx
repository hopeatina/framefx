import React from 'react';

/** Common aspect ratio presets */
export type AspectRatioPreset = '16:9' | '9:16' | '1:1' | '4:3';

/** Object-fit strategy for content within the aspect container */
export type FitMode = 'contain' | 'cover' | 'fill';

export interface AspectProps {
  /** Aspect ratio as a preset or custom string (e.g. '21:9') */
  ratio: AspectRatioPreset | string;
  /** How content should fit within the aspect container */
  fit?: FitMode;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  children?: React.ReactNode;
}

/**
 * Parses an aspect ratio string (e.g. '16:9') into a numeric value.
 */
function parseRatio(ratio: string): number {
  const parts = ratio.split(':');
  if (parts.length === 2) {
    const w = parseFloat(parts[0]);
    const h = parseFloat(parts[1]);
    if (!isNaN(w) && !isNaN(h) && h !== 0) {
      return w / h;
    }
  }
  return 16 / 9; // fallback
}

/**
 * Maps fit mode to CSS overflow and object-fit equivalent behavior.
 */
function getFitStyles(fit: FitMode): React.CSSProperties {
  switch (fit) {
    case 'contain':
      return {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      };
    case 'cover':
      return {
        overflow: 'hidden',
      };
    case 'fill':
      return {
        overflow: 'hidden',
      };
    default:
      return {};
  }
}

/**
 * Aspect ratio handler component.
 *
 * Wraps children in a container that maintains a specific aspect ratio.
 * Supports preset ratios ('16:9', '9:16', '1:1', '4:3') as well as
 * custom ratio strings (e.g. '21:9'). The `fit` prop controls how
 * content behaves within the constrained area.
 */
export const Aspect: React.FC<AspectProps> = ({
  ratio,
  fit = 'contain',
  style,
  className,
  children,
}) => {
  const numericRatio = parseRatio(ratio);
  const fitStyles = getFitStyles(fit);

  const containerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    aspectRatio: numericRatio,
    ...fitStyles,
    ...style,
  };

  const innerStyle: React.CSSProperties =
    fit === 'cover'
      ? {
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }
      : fit === 'fill'
        ? {
            width: '100%',
            height: '100%',
          }
        : {};

  return (
    <div className={className} style={containerStyle}>
      {fit === 'contain' ? (
        children
      ) : (
        <div style={innerStyle}>{children}</div>
      )}
    </div>
  );
};
