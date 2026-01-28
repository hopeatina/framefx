import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export type PatternType = 'dots' | 'lines' | 'grid' | 'crosshatch';

export interface PatternProps {
  /** Pattern type to render. Default: 'dots' */
  type?: PatternType;
  /** Scale of the pattern (spacing between elements). Default: 20 */
  scale?: number;
  /** Opacity of the pattern overlay (0-1). Default: 0.15 */
  opacity?: number;
  /** Color of the pattern elements. Default: '#ffffff' */
  color?: string;
  /** Animate the pattern over time. Default: false */
  animated?: boolean;
  /** Animation speed multiplier. Default: 0.5 */
  speed?: number;
  /** Seed for deterministic randomness in animated mode. Default: 0 */
  seed?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Child elements rendered beneath the pattern overlay */
  children?: React.ReactNode;
}

function buildDotsSvg(scale: number, color: string, radius: number): string {
  const r = Math.max(1, radius);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${scale}" height="${scale}">`,
    `<circle cx="${scale / 2}" cy="${scale / 2}" r="${r}" fill="${color}"/>`,
    `</svg>`,
  ].join('');
}

function buildLinesSvg(scale: number, color: string, strokeWidth: number): string {
  const sw = Math.max(0.5, strokeWidth);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${scale}" height="${scale}">`,
    `<line x1="0" y1="${scale}" x2="${scale}" y2="0" stroke="${color}" stroke-width="${sw}"/>`,
    `</svg>`,
  ].join('');
}

function buildGridSvg(scale: number, color: string, strokeWidth: number): string {
  const sw = Math.max(0.5, strokeWidth);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${scale}" height="${scale}">`,
    `<line x1="${scale}" y1="0" x2="${scale}" y2="${scale}" stroke="${color}" stroke-width="${sw}"/>`,
    `<line x1="0" y1="${scale}" x2="${scale}" y2="${scale}" stroke="${color}" stroke-width="${sw}"/>`,
    `</svg>`,
  ].join('');
}

function buildCrosshatchSvg(scale: number, color: string, strokeWidth: number): string {
  const sw = Math.max(0.5, strokeWidth);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${scale}" height="${scale}">`,
    `<line x1="0" y1="0" x2="${scale}" y2="${scale}" stroke="${color}" stroke-width="${sw}"/>`,
    `<line x1="${scale}" y1="0" x2="0" y2="${scale}" stroke="${color}" stroke-width="${sw}"/>`,
    `</svg>`,
  ].join('');
}

/**
 * Pattern overlay component.
 *
 * Renders a repeating SVG pattern (dots, lines, grid, or crosshatch)
 * on top of children. Supports optional animated drift.
 */
export const Pattern: React.FC<PatternProps> = ({
  type = 'dots',
  scale = 20,
  opacity = 0.15,
  color = '#ffffff',
  animated = false,
  speed = 0.5,
  seed = 0,
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  const svgMarkup = useMemo(() => {
    const strokeWidth = Math.max(0.5, scale * 0.05);
    const dotRadius = Math.max(1, scale * 0.1);

    switch (type) {
      case 'dots':
        return buildDotsSvg(scale, color, dotRadius);
      case 'lines':
        return buildLinesSvg(scale, color, strokeWidth);
      case 'grid':
        return buildGridSvg(scale, color, strokeWidth);
      case 'crosshatch':
        return buildCrosshatchSvg(scale, color, strokeWidth);
      default:
        return buildDotsSvg(scale, color, dotRadius);
    }
  }, [type, scale, color]);

  const dataUri = `data:image/svg+xml,${encodeURIComponent(svgMarkup)}`;

  // Animated offset for a gentle drifting effect
  const offsetX = animated ? (frame * speed + seed) % scale : 0;
  const offsetY = animated ? (frame * speed * 0.7 + seed) % scale : 0;

  return (
    <AbsoluteFill style={{ position: 'relative', ...style }}>
      {children}
      <AbsoluteFill
        style={{
          backgroundImage: `url("${dataUri}")`,
          backgroundRepeat: 'repeat',
          backgroundPosition: `${offsetX}px ${offsetY}px`,
          opacity,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
