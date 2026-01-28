import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';

export interface SafeAreaProps {
  /** Safe area inset as percentage of width/height (default: title safe = 10%) */
  inset?: number;
  /** Show debug border */
  debug?: boolean;
  /**
   * Render visible guide lines showing the safe area boundary.
   * Useful in Remotion Studio for design alignment.  Guides are rendered as
   * semi-transparent coloured borders and crosshair lines that do not affect
   * the layout of children.
   */
  showGuides?: boolean;
  /** Colour of the guide lines when `showGuides` is true (default: cyan at 50% opacity). */
  guideColor?: string;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

export const SafeArea: React.FC<SafeAreaProps> = ({
  inset = 10,
  debug = false,
  showGuides = false,
  guideColor = 'rgba(0, 255, 255, 0.5)',
  style,
  className,
  children,
}) => {
  const { width, height } = useVideoConfig();
  const xInset = (width * inset) / 100;
  const yInset = (height * inset) / 100;

  const safeWidth = width - xInset * 2;
  const safeHeight = height - yInset * 2;

  const merged: React.CSSProperties = {
    position: 'absolute',
    left: xInset,
    top: yInset,
    width: safeWidth,
    height: safeHeight,
    ...(debug ? { border: '1px dashed rgba(255,0,0,0.5)' } : {}),
    ...style,
  };

  const guideLine: React.CSSProperties = {
    position: 'absolute',
    pointerEvents: 'none',
  };

  return (
    <div style={merged} className={className}>
      {children}
      {showGuides && (
        <>
          {/* Safe area border */}
          <div
            style={{
              ...guideLine,
              inset: 0,
              border: `2px solid ${guideColor}`,
              boxSizing: 'border-box',
            }}
          />
          {/* Horizontal centre line */}
          <div
            style={{
              ...guideLine,
              left: 0,
              right: 0,
              top: '50%',
              height: 0,
              borderTop: `1px dashed ${guideColor}`,
            }}
          />
          {/* Vertical centre line */}
          <div
            style={{
              ...guideLine,
              top: 0,
              bottom: 0,
              left: '50%',
              width: 0,
              borderLeft: `1px dashed ${guideColor}`,
            }}
          />
          {/* Top-left corner marker */}
          <div
            style={{
              ...guideLine,
              top: 0,
              left: 0,
              width: 20,
              height: 20,
              borderRight: `1px solid ${guideColor}`,
              borderBottom: `1px solid ${guideColor}`,
            }}
          />
          {/* Top-right corner marker */}
          <div
            style={{
              ...guideLine,
              top: 0,
              right: 0,
              width: 20,
              height: 20,
              borderLeft: `1px solid ${guideColor}`,
              borderBottom: `1px solid ${guideColor}`,
            }}
          />
          {/* Bottom-left corner marker */}
          <div
            style={{
              ...guideLine,
              bottom: 0,
              left: 0,
              width: 20,
              height: 20,
              borderRight: `1px solid ${guideColor}`,
              borderTop: `1px solid ${guideColor}`,
            }}
          />
          {/* Bottom-right corner marker */}
          <div
            style={{
              ...guideLine,
              bottom: 0,
              right: 0,
              width: 20,
              height: 20,
              borderLeft: `1px solid ${guideColor}`,
              borderTop: `1px solid ${guideColor}`,
            }}
          />
        </>
      )}
    </div>
  );
};
