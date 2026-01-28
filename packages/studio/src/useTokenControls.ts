import { getInputProps } from 'remotion';
import type { DeepPartial, MotionTokens } from '@framefx/core';
import type { TokenControls } from './visualControls';

/**
 * Shape of the input props object when token controls are embedded.
 */
export interface TokenControlInputProps {
  tokenControls?: Partial<TokenControls>;
}

/**
 * Maps an easing preset name to a known token key.
 * The actual cubic bezier values are resolved by the core token system.
 */
function mapEasingPreset(
  preset: string,
): keyof MotionTokens['ease'] | undefined {
  const valid = [
    'linear', 'easeIn', 'easeOut', 'easeInOut',
    'sharp', 'smooth', 'snappy', 'playful', 'dramatic',
  ] as const;
  return valid.includes(preset as (typeof valid)[number])
    ? (preset as keyof MotionTokens['ease'])
    : undefined;
}

/**
 * Reads token control values from Remotion Studio input props
 * and converts them into a `DeepPartial<MotionTokens>` override object.
 *
 * Usage in a Remotion composition:
 * ```tsx
 * import { MographProvider } from '@framefx/core';
 * import { useTokenControls } from '@framefx/studio';
 *
 * export const MyComp: React.FC = () => {
 *   const overrides = useTokenControls();
 *   return (
 *     <MographProvider tokens={overrides}>
 *       {/* children *\/}
 *     </MographProvider>
 *   );
 * };
 * ```
 */
export function useTokenControls(): DeepPartial<MotionTokens> {
  const inputProps = getInputProps() as TokenControlInputProps;
  const controls = inputProps?.tokenControls;

  if (!controls) {
    return {};
  }

  const overrides: DeepPartial<MotionTokens> = {};

  // ─── Duration overrides ───
  if (controls.duration) {
    overrides.duration = {};
    const d = controls.duration;
    if (d.fast !== undefined) overrides.duration.fast = d.fast;
    if (d.normal !== undefined) overrides.duration.normal = d.normal;
    if (d.slow !== undefined) overrides.duration.slow = d.slow;
    if (d.enter !== undefined) overrides.duration.enter = d.enter;
    if (d.exit !== undefined) overrides.duration.exit = d.exit;
  }

  // ─── Spring overrides ───
  if (controls.spring) {
    // Apply to the 'gentle' spring preset as a representative override.
    // For full preset control, use the presets system instead.
    const s = controls.spring;
    overrides.spring = {
      gentle: {
        stiffness: s.stiffness,
        damping: s.damping,
        mass: s.mass,
      },
    };
  }

  // ─── Stagger overrides ───
  if (controls.stagger) {
    overrides.stagger = {
      normal: controls.stagger.delay,
    };
  }

  // ─── Distance overrides ───
  if (controls.distance) {
    const dist = controls.distance;
    overrides.distance = {};
    if (dist.xs !== undefined) overrides.distance.xs = dist.xs;
    if (dist.sm !== undefined) overrides.distance.sm = dist.sm;
    if (dist.md !== undefined) overrides.distance.md = dist.md;
    if (dist.lg !== undefined) overrides.distance.lg = dist.lg;
    if (dist.xl !== undefined) overrides.distance.xl = dist.xl;
  }

  // ─── Scale overrides ───
  if (controls.scale) {
    const sc = controls.scale;
    overrides.scale = {};
    if (sc.subtle !== undefined) overrides.scale.subtle = sc.subtle;
    if (sc.small !== undefined) overrides.scale.small = sc.small;
    if (sc.medium !== undefined) overrides.scale.medium = sc.medium;
    if (sc.pop !== undefined) overrides.scale.pop = sc.pop;
    if (sc.grow !== undefined) overrides.scale.grow = sc.grow;
  }

  // ─── FX overrides ───
  if (controls.fx) {
    overrides.fx = {};
    if (controls.fx.blur) {
      overrides.fx.blur = { ...controls.fx.blur };
    }
    if (controls.fx.grain) {
      overrides.fx.grain = { ...controls.fx.grain };
    }
  }

  return overrides;
}
