import { getInputProps } from 'remotion';
import type { MotionTokens, DeepPartial } from '@framefx/core';

export interface StudioTokenOverrides {
  tokens?: DeepPartial<MotionTokens>;
}

/**
 * Hook that reads token overrides from Remotion Studio input props.
 * Allows designers to tweak tokens via the Studio UI.
 */
export function useStudioTokens(): DeepPartial<MotionTokens> | undefined {
  const props = getInputProps() as StudioTokenOverrides;
  return props?.tokens;
}
