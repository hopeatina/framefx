import type { AnimationValues } from './types';
import { IDENTITY_VALUES } from './merge';

type CSSProps = React.CSSProperties;

/** Build a CSS transform string from animation values */
export function buildTransform(values: AnimationValues): string {
  const parts: string[] = [];

  const x = values.x ?? 0;
  const y = values.y ?? 0;
  const z = values.z ?? 0;
  if (x !== 0 || y !== 0 || z !== 0) {
    parts.push(`translate3d(${x}px, ${y}px, ${z}px)`);
  }

  const sx = values.scaleX ?? 1;
  const sy = values.scaleY ?? 1;
  if (sx !== 1 || sy !== 1) {
    parts.push(`scaleX(${sx}) scaleY(${sy})`);
  }

  const rotate = values.rotate ?? 0;
  if (rotate !== 0) {
    parts.push(`rotate(${rotate}deg)`);
  }

  const rx = values.rotateX ?? 0;
  if (rx !== 0) {
    parts.push(`rotateX(${rx}deg)`);
  }

  const ry = values.rotateY ?? 0;
  if (ry !== 0) {
    parts.push(`rotateY(${ry}deg)`);
  }

  const skx = values.skewX ?? 0;
  if (skx !== 0) {
    parts.push(`skewX(${skx}deg)`);
  }

  const sky = values.skewY ?? 0;
  if (sky !== 0) {
    parts.push(`skewY(${sky}deg)`);
  }

  return parts.join(' ');
}

/** Build a CSS filter string from animation values */
export function buildFilter(values: AnimationValues): string {
  const parts: string[] = [];

  const blur = values.blur ?? IDENTITY_VALUES.blur;
  if (blur !== 0) {
    parts.push(`blur(${blur}px)`);
  }

  const brightness = values.brightness ?? IDENTITY_VALUES.brightness;
  if (brightness !== 1) {
    parts.push(`brightness(${brightness})`);
  }

  const contrast = values.contrast ?? IDENTITY_VALUES.contrast;
  if (contrast !== 1) {
    parts.push(`contrast(${contrast})`);
  }

  const saturate = values.saturate ?? IDENTITY_VALUES.saturate;
  if (saturate !== 1) {
    parts.push(`saturate(${saturate})`);
  }

  const hue = values.hueRotate ?? 0;
  if (hue !== 0) {
    parts.push(`hue-rotate(${hue}deg)`);
  }

  const gray = values.grayscale ?? 0;
  if (gray !== 0) {
    parts.push(`grayscale(${gray})`);
  }

  const sep = values.sepia ?? 0;
  if (sep !== 0) {
    parts.push(`sepia(${sep})`);
  }

  const inv = values.invert ?? 0;
  if (inv !== 0) {
    parts.push(`invert(${inv})`);
  }

  return parts.join(' ');
}

/** Build a CSS box-shadow string for glow effects */
export function buildGlow(values: AnimationValues): string {
  const radius = values.glowRadius ?? 0;
  const intensity = values.glowIntensity ?? 0;
  if (radius === 0 && intensity === 0) return '';

  const color = values.glowColor ?? 'rgba(255, 255, 255, 0.8)';
  const spread = radius * intensity;
  return `0 0 ${radius}px ${spread}px ${color}`;
}

/**
 * Convert AnimationValues to React.CSSProperties.
 * Only sets properties that differ from identity.
 */
export function applyValues(values: AnimationValues): CSSProps {
  const style: CSSProps = {};

  // Transform
  const transform = buildTransform(values);
  if (transform) {
    style.transform = transform;
  }

  // Transform origin
  const ox = values.originX;
  const oy = values.originY;
  if (ox !== undefined || oy !== undefined) {
    const oxPct = ((ox ?? 0.5) * 100).toFixed(1);
    const oyPct = ((oy ?? 0.5) * 100).toFixed(1);
    style.transformOrigin = `${oxPct}% ${oyPct}%`;
  }

  // Filter
  const filter = buildFilter(values);
  if (filter) {
    style.filter = filter;
  }

  // Opacity
  if (values.opacity !== undefined) {
    style.opacity = values.opacity;
  }

  // Clip path
  if (values.clipPath !== undefined) {
    style.clipPath = values.clipPath;
  }

  // Colors
  if (values.color !== undefined) {
    style.color = values.color;
  }
  if (values.backgroundColor !== undefined) {
    style.backgroundColor = values.backgroundColor;
  }
  if (values.borderColor !== undefined) {
    style.borderColor = values.borderColor;
  }

  // Glow (via box-shadow)
  const glow = buildGlow(values);
  if (glow) {
    style.boxShadow = glow;
  }

  // SVG properties
  if (values.strokeDashoffset !== undefined) {
    style.strokeDashoffset = values.strokeDashoffset;
  }
  if (values.strokeDasharray !== undefined) {
    style.strokeDasharray = values.strokeDasharray;
  }
  if (values.strokeWidth !== undefined) {
    style.strokeWidth = values.strokeWidth;
  }
  if (values.stroke !== undefined) {
    style.stroke = values.stroke;
  }
  if (values.fill !== undefined) {
    style.fill = values.fill;
  }

  // Typography
  if (values.fontSize !== undefined) {
    style.fontSize = values.fontSize;
  }
  if (values.fontWeight !== undefined) {
    style.fontWeight = values.fontWeight;
  }
  if (values.letterSpacing !== undefined) {
    style.letterSpacing = values.letterSpacing;
  }
  if (values.lineHeight !== undefined) {
    style.lineHeight = values.lineHeight;
  }

  return style;
}
