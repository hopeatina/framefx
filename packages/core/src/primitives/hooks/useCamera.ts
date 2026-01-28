import { useCurrentFrame } from 'remotion';
import { useTokens } from '../../context/MographProvider';
import type {
  UseCameraOptions,
  CameraHookResult,
  AnimationValues,
  AnimationRef,
  AnimationFn,
} from '../types';
import { computePhaseProgress, resolvePhaseTiming } from '../phases';
import { applyValues } from '../apply';
import { mergeAll } from '../merge';
import { resolveAnimation } from '../library';

function resolveRef(ref: AnimationRef): AnimationFn {
  if (typeof ref === 'function') return ref;
  const entry = resolveAnimation(ref);
  if (!entry) {
    throw new Error(`Unknown animation: "${ref}"`);
  }
  return entry.fn;
}

/**
 * Viewport-level camera effects.
 * Applies camera transforms (pan, zoom, shake, etc.) to a container.
 *
 * @example
 * ```tsx
 * const { style } = useCamera({
 *   effects: [
 *     { animation: cameraZoom(0.1), phase: 'in', timing: { duration: 'slow' } },
 *     { animation: 'cameraShake', phase: 'accent', timing: { at: 60, duration: 'fast' } },
 *   ],
 * });
 * return <div style={style}>{children}</div>;
 * ```
 */
export function useCamera(options: UseCameraOptions): CameraHookResult {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const { effects } = options;

  const allValues: AnimationValues[] = [];

  for (const effect of effects) {
    const { animation, phase, timing } = effect;
    const animFn = resolveRef(animation);
    const startFrame = timing?.at ?? 0;

    // Create timing without the 'at' property for phase resolution
    const phaseTiming = timing ? {
      delay: timing.delay,
      duration: timing.duration,
      easing: timing.easing,
      iterations: timing.iterations,
      alternate: timing.alternate,
      hold: timing.hold,
    } : undefined;

    const resolved = resolvePhaseTiming(phaseTiming, phase, tokens);
    const progress = computePhaseProgress(phase, frame, startFrame, resolved);

    if (progress > 0 || frame >= startFrame) {
      const values = animFn(progress);
      allValues.push(values);
    }
  }

  const values = mergeAll(allValues);

  // Convert camera values to transform-based style
  const style = applyCameraValues(values);

  return { values, style };
}

/**
 * Convert camera-specific values to CSS transforms for a viewport container.
 */
function applyCameraValues(values: AnimationValues): React.CSSProperties {
  const parts: string[] = [];

  const cx = values.cameraX ?? 0;
  const cy = values.cameraY ?? 0;
  if (cx !== 0 || cy !== 0) {
    parts.push(`translate(${cx}px, ${cy}px)`);
  }

  const zoom = values.cameraZoom ?? 1;
  if (zoom !== 1) {
    parts.push(`scale(${zoom})`);
  }

  const rotate = values.cameraRotate ?? 0;
  if (rotate !== 0) {
    parts.push(`rotate(${rotate}deg)`);
  }

  const style: React.CSSProperties = {};
  if (parts.length > 0) {
    style.transform = parts.join(' ');
  }

  return style;
}
