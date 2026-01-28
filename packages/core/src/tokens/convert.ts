import type { MotionTokens } from './types';
import { BASE_FPS } from './defaults';

/**
 * Convert frame-based token values from base FPS to target FPS.
 * `duration="normal"` always means ~0.5s regardless of composition FPS.
 */
export function convertTokensToFps(
  tokens: MotionTokens,
  targetFps: number,
  baseFps: number = BASE_FPS,
): MotionTokens {
  if (targetFps === baseFps) return tokens;

  const ratio = targetFps / baseFps;
  const round = (v: number) => Math.round(v * ratio);

  return {
    ...tokens,
    duration: {
      instant: round(tokens.duration.instant),
      fast: round(tokens.duration.fast),
      normal: round(tokens.duration.normal),
      slow: round(tokens.duration.slow),
      slower: round(tokens.duration.slower),
      slowest: round(tokens.duration.slowest),
      enter: round(tokens.duration.enter),
      exit: round(tokens.duration.exit),
      emphasis: round(tokens.duration.emphasis),
      shift: round(tokens.duration.shift),
      morph: round(tokens.duration.morph),
    },
    stagger: {
      ...tokens.stagger,
      tight: round(tokens.stagger.tight),
      normal: round(tokens.stagger.normal),
      relaxed: round(tokens.stagger.relaxed),
      dramatic: round(tokens.stagger.dramatic),
    },
  };
}
