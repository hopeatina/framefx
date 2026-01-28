// ─── Basic Effects ───
export { Noise } from './components/Noise';
export type { NoiseProps } from './components/Noise';
export { Gradient } from './components/Gradient';
export type { GradientProps } from './components/Gradient';
export { Glow } from './components/Glow';
export type { GlowProps } from './components/Glow';
export { Vignette } from './components/Vignette';
export type { VignetteProps } from './components/Vignette';
export { ChromaticAberration } from './components/ChromaticAberration';
export type { ChromaticAberrationProps } from './components/ChromaticAberration';
export { ColorOverlay } from './components/ColorOverlay';
export type { ColorOverlayProps } from './components/ColorOverlay';
export { Scanlines } from './components/Scanlines';
export type { ScanlinesProps } from './components/Scanlines';
export { Blur } from './components/Blur';
export type { BlurProps } from './components/Blur';
export { Glitch } from './components/Glitch';
export type { GlitchProps } from './components/Glitch';
export { MotionBlur } from './components/MotionBlur';
export type { MotionBlurProps } from './components/MotionBlur';
export { Pattern } from './components/Pattern';
export type { PatternProps, PatternType } from './components/Pattern';
export { Background } from './components/Background';
export type { BackgroundProps, BackgroundFit } from './components/Background';

// ─── Token-aware Effects ───
export { Noise as TokenNoise } from './Noise';
export type { NoiseProps as TokenNoiseProps, NoiseIntensity } from './Noise';
export { TokenGlow } from './TokenGlow';
export type { TokenGlowProps, GlowIntensity } from './TokenGlow';
export { TokenVignette } from './TokenVignette';
export type { TokenVignetteProps, VignetteIntensity } from './TokenVignette';
export { TokenGradient } from './TokenGradient';
export type { TokenGradientProps, GradientSpeed } from './TokenGradient';
export { TokenBlur } from './TokenBlur';
export type { TokenBlurProps, BlurAmount } from './TokenBlur';
export { TokenGlitch } from './TokenGlitch';
export type { TokenGlitchProps, GlitchIntensity } from './TokenGlitch';
