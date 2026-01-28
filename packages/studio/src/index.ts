// Token Schemas
export {
  durationSchema,
  easeSchema,
  springPresetSchema,
  staggerTokenSchema,
  distanceSchema,
  scaleSchema,
  rotateSchema,
  blurSchema,
  enterPresetSchema,
  cubicBezierSchema,
  springSchema,
  staggerSchema,
} from './schemas/tokens';

export { motionOptionsSchema, motionPropsSchema } from './schemas/motion';

export {
  fadePropsSchema,
  slidePropsSchema,
  lowerThirdSchema,
  titleCardSchema,
} from './schemas/components';

// Animation Schemas
export {
  animationTimingSchema,
  enterAnimationSchema,
  fadeAnimationSchema,
  slideAnimationSchema,
  scaleAnimationSchema,
  rotateAnimationSchema,
  blurAnimationSchema,
  animationSchema,
} from './schemas/animation';
export type { AnimationTiming, EnterAnimation, Animation } from './schemas/animation';

// Effect Schemas
export {
  noiseEffectSchema,
  gradientEffectSchema,
  vignetteEffectSchema,
  glowEffectSchema,
  colorOverlayEffectSchema,
  effectSchema,
} from './schemas/effects';
export type { Effect } from './schemas/effects';

// Theme Schemas
export {
  colorSchema,
  fontSchema,
  paletteSchema,
  typographySchema,
  themeSchema,
} from './schemas/theme';
export type { Theme, Palette, Typography, Font } from './schemas/theme';

// Composition Schemas
export {
  resolutionSchema,
  resolutionPresets,
  fpsSchema,
  compositionSchema,
  projectSchema,
} from './schemas/composition';
export type { Resolution, Composition, Project } from './schemas/composition';

// Studio Control Schemas (component-level)
export {
  animationEntryControlSchema,
  fadeControlSchema,
  slideControlSchema,
  scaleControlSchema as scaleControlSchemaComponent,
  rotateControlSchema,
  blurControlSchema,
  lowerThirdControlSchema,
  titleCardControlSchema,
} from './schemas/controls';
export type {
  AnimationEntryControls,
  FadeControls,
  SlideControls,
  ScaleControls as ScaleControlsComponent,
  RotateControls,
  BlurControls,
  LowerThirdControls,
  TitleCardControls,
} from './schemas/controls';

// Controls
export { defaultsFromSchema, validateProps } from './controls';

// Visual Controls (token-tuning schemas for Studio props panel)
export {
  durationControlSchema,
  easingControlSchema,
  springControlSchema,
  staggerControlSchema,
  distanceControlSchema,
  scaleControlSchema as scaleControlSchemaToken,
  fxControlSchema,
  tokenControlSchema,
} from './visualControls';
export type {
  DurationControls,
  EasingControls,
  SpringControls,
  StaggerControls,
  DistanceControls,
  ScaleControls as ScaleControlsToken,
  FxControls,
  TokenControls,
} from './visualControls';

// Studio hooks
export { useStudioTokens } from './useStudioTokens';
export type { StudioTokenOverrides } from './useStudioTokens';

export { useTokenControls } from './useTokenControls';
export type { TokenControlInputProps } from './useTokenControls';

// Export config
export { defineComposition } from './exportConfig';
export type { StudioCompositionConfig } from './exportConfig';

// Config export utilities
export {
  exportTokenConfig,
  serializeTokens,
  exportTokensAsJSON,
} from './configExport';

// Presets
export {
  presets,
  presetNames,
  getPreset,
} from './presets';
export type { PresetName } from './presets';
