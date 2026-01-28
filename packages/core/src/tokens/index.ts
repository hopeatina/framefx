export type {
  CubicBezier,
  SpringConfig,
  StaggerFn,
  StaggerPattern,
  DurationToken,
  EaseToken,
  SpringToken,
  StaggerToken,
  DistanceToken,
  ScaleToken,
  RotateToken,
  BlurToken,
  MotionTokens,
  EnterPreset,
  MotionOptions,
  FrameFXConfig,
  DeepPartial,
} from './types';

export { defaultTokens, BASE_FPS } from './defaults';
export { convertTokensToFps } from './convert';
export {
  resolveDuration,
  resolveEase,
  resolveDistance,
  resolveScale,
  resolveRotation,
  resolveBlur,
  resolveSpring,
  resolveStagger,
  bezierToEasing,
} from './resolve';
