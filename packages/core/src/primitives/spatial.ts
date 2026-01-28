import type { SpatialElement, SpatialPatternFn } from './types';

/**
 * Cascade: directional reveal based on element position.
 *
 * @param direction - 'left-to-right' | 'right-to-left' | 'top-to-bottom' | 'bottom-to-top' | 'center-out' | 'edges-in'
 * @returns SpatialPatternFn
 */
export function cascade(
  direction:
    | 'left-to-right'
    | 'right-to-left'
    | 'top-to-bottom'
    | 'bottom-to-top'
    | 'center-out'
    | 'edges-in' = 'left-to-right',
): SpatialPatternFn {
  return (progress: number, element: SpatialElement, total: number) => {
    let position: number;

    switch (direction) {
      case 'left-to-right':
        position = element.x;
        break;
      case 'right-to-left':
        position = 1 - element.x;
        break;
      case 'top-to-bottom':
        position = element.y;
        break;
      case 'bottom-to-top':
        position = 1 - element.y;
        break;
      case 'center-out': {
        const dx = element.x - 0.5;
        const dy = element.y - 0.5;
        position = Math.sqrt(dx * dx + dy * dy) * Math.SQRT2;
        break;
      }
      case 'edges-in': {
        const dx = element.x - 0.5;
        const dy = element.y - 0.5;
        position = 1 - Math.sqrt(dx * dx + dy * dy) * Math.SQRT2;
        break;
      }
    }

    // Scale progress so elements animate in sequence
    // Each element gets a window within the total progress
    const overlap = 0.5; // How much elements overlap in time
    const window = 1 / (1 + (1 - overlap) * (total - 1) / total);
    const start = position * (1 - window);
    const elementProgress = Math.max(0, Math.min(1, (progress - start) / window));

    return elementProgress;
  };
}

/**
 * Ripple: radial spread from a center point.
 *
 * @param centerX - Center X (0-1, default 0.5)
 * @param centerY - Center Y (0-1, default 0.5)
 * @param falloff - How quickly the ripple falls off (default 1)
 */
export function ripple(
  centerX = 0.5,
  centerY = 0.5,
  falloff = 1,
): SpatialPatternFn {
  return (progress: number, element: SpatialElement) => {
    const dx = element.x - centerX;
    const dy = element.y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy) * Math.SQRT2;

    // Elements further from center start later
    const delay = distance * falloff;
    const window = 1 - delay * 0.5;
    const elementProgress = Math.max(0, Math.min(1, (progress - delay * 0.5) / Math.max(window, 0.01)));

    return elementProgress;
  };
}

/**
 * Wave: sinusoidal propagation across elements.
 *
 * @param frequency - Wave frequency (default 1)
 * @param direction - Angle in degrees (0 = left-to-right, 90 = top-to-bottom)
 * @param amplitude - How much the wave modulates timing (0-1, default 0.3)
 */
export function wave(
  frequency = 1,
  direction = 0,
  amplitude = 0.3,
): SpatialPatternFn {
  const rad = (direction * Math.PI) / 180;
  const dirX = Math.cos(rad);
  const dirY = Math.sin(rad);

  return (progress: number, element: SpatialElement) => {
    const projection = element.x * dirX + element.y * dirY;
    const waveOffset = Math.sin(projection * frequency * Math.PI * 2) * amplitude;
    const elementProgress = Math.max(0, Math.min(1, progress + waveOffset));
    return elementProgress;
  };
}

/**
 * Field: arbitrary spatial function for custom patterns.
 *
 * @param fn - Function that maps (x, y) normalized coords to a delay factor (0-1)
 */
export function field(
  fn: (x: number, y: number) => number,
): SpatialPatternFn {
  return (progress: number, element: SpatialElement) => {
    const delay = fn(element.x, element.y);
    const window = 1 - delay * 0.5;
    const elementProgress = Math.max(0, Math.min(1, (progress - delay * 0.5) / Math.max(window, 0.01)));
    return elementProgress;
  };
}

/**
 * Stagger: index-based timing patterns.
 *
 * @param pattern - 'linear' | 'ease-out' | 'ease-in' | 'center' | 'edges' | 'random'
 * @param overlap - How much elements overlap (0 = sequential, 1 = simultaneous)
 */
export function stagger(
  pattern: 'linear' | 'ease-out' | 'ease-in' | 'center' | 'edges' | 'random' = 'linear',
  overlap = 0.5,
): SpatialPatternFn {
  return (progress: number, element: SpatialElement, total: number) => {
    if (total <= 1) return progress;

    const index = element.index;
    let normalizedIndex: number;

    switch (pattern) {
      case 'linear':
        normalizedIndex = index / (total - 1);
        break;
      case 'ease-out': {
        const t = index / (total - 1);
        normalizedIndex = 1 - (1 - t) * (1 - t);
        break;
      }
      case 'ease-in': {
        const t = index / (total - 1);
        normalizedIndex = t * t;
        break;
      }
      case 'center': {
        const center = (total - 1) / 2;
        normalizedIndex = Math.abs(index - center) / center;
        break;
      }
      case 'edges': {
        const center = (total - 1) / 2;
        normalizedIndex = 1 - Math.abs(index - center) / center;
        break;
      }
      case 'random':
        // Deterministic pseudo-random using sin
        normalizedIndex = Math.abs(Math.sin(index * 9301 + 49297) % 1);
        break;
    }

    // Map to a staggered window
    const window = overlap + (1 - overlap) / total;
    const start = normalizedIndex * (1 - window);
    const elementProgress = Math.max(0, Math.min(1, (progress - start) / window));

    return elementProgress;
  };
}

// ─── Utility: Grid Element Generator ───

/**
 * Generate spatial elements for a grid layout.
 *
 * @param cols - Number of columns
 * @param rows - Number of rows
 * @returns Array of SpatialElement with normalized x,y coordinates
 */
export function gridElements(cols: number, rows: number): SpatialElement[] {
  const elements: SpatialElement[] = [];
  let index = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      elements.push({
        index,
        x: cols > 1 ? c / (cols - 1) : 0.5,
        y: rows > 1 ? r / (rows - 1) : 0.5,
      });
      index++;
    }
  }
  return elements;
}

/**
 * Generate spatial elements for a linear list.
 *
 * @param count - Number of elements
 * @param direction - 'horizontal' | 'vertical'
 */
export function listElements(
  count: number,
  direction: 'horizontal' | 'vertical' = 'horizontal',
): SpatialElement[] {
  return Array.from({ length: count }, (_, i) => ({
    index: i,
    x: direction === 'horizontal' ? (count > 1 ? i / (count - 1) : 0.5) : 0.5,
    y: direction === 'vertical' ? (count > 1 ? i / (count - 1) : 0.5) : 0.5,
  }));
}
