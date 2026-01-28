import React from 'react';
import { AbsoluteFill } from 'remotion';

/** Safe area type presets */
export type SafeAreaType = 'title' | 'action' | 'custom';

/** Custom margin specification (percentages) */
export interface SafeAreaMargins {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

export interface SafeAreaProps {
  /** Safe area type: title (10% inset), action (5% inset), or custom */
  type?: SafeAreaType;
  /** Custom margins as percentages. Only used when type is 'custom'. */
  margins?: SafeAreaMargins;
  /** Show visual guide borders (useful during development) */
  showGuides?: boolean;
  children?: React.ReactNode;
}

/** Inset percentages for each safe area type */
const SAFE_AREA_INSETS: Record<Exclude<SafeAreaType, 'custom'>, number> = {
  title: 10,
  action: 5,
};

/**
 * Title-safe and action-safe area component.
 *
 * Constrains children within broadcast-standard safe zones:
 * - **title**: 10% inset on all sides (text and graphics must be within)
 * - **action**: 5% inset on all sides (important action must be within)
 * - **custom**: User-defined percentage margins
 *
 * Enable `showGuides` during development to visualize the safe area boundary.
 */
export const SafeArea: React.FC<SafeAreaProps> = ({
  type = 'title',
  margins,
  showGuides = false,
  children,
}) => {
  let top: string;
  let right: string;
  let bottom: string;
  let left: string;

  if (type === 'custom' && margins) {
    top = `${margins.top ?? 0}%`;
    right = `${margins.right ?? 0}%`;
    bottom = `${margins.bottom ?? 0}%`;
    left = `${margins.left ?? 0}%`;
  } else {
    const inset = SAFE_AREA_INSETS[type === 'custom' ? 'title' : type];
    top = `${inset}%`;
    right = `${inset}%`;
    bottom = `${inset}%`;
    left = `${inset}%`;
  }

  const areaStyle: React.CSSProperties = {
    position: 'absolute',
    top,
    right,
    bottom,
    left,
    ...(showGuides
      ? {
          border: '1px dashed rgba(255, 0, 0, 0.5)',
          boxSizing: 'border-box',
        }
      : {}),
  };

  return (
    <AbsoluteFill>
      <div style={areaStyle}>{children}</div>
    </AbsoluteFill>
  );
};
