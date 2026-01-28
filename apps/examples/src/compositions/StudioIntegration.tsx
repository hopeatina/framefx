import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { MographProvider, FadeIn, Motion, defaultTokens } from '@framefx/core';
import {
  useStudioTokens,
  useTokenControls,
  presets,
  getPreset,
  defineComposition,
} from '@framefx/studio';

/**
 * StudioIntegration — Demonstrates @framefx/studio features.
 *
 * Showcases:
 * - useStudioTokens: override motion tokens via Remotion Studio props panel
 * - useTokenControls: expose token controls in the Studio UI
 * - presets: built-in motion presets (e.g., "cinematic", "energetic")
 * - defineComposition: typed composition configuration helper
 *
 * This composition is designed to work with the Remotion Studio props panel.
 * When running `remotion studio`, users can tweak tokens in real time.
 */

const LABEL_STYLE: React.CSSProperties = {
  position: 'absolute',
  top: 32,
  left: 48,
  fontSize: 24,
  fontWeight: 500,
  color: '#94A3B8',
  fontFamily: 'Inter, system-ui, sans-serif',
  zIndex: 10,
};

const CENTER_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

const CARD_STYLE: React.CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: 16,
  padding: '32px 48px',
  textAlign: 'center' as const,
};

/**
 * Example of defineComposition — declares a composition with typed props
 * and studio-friendly schema metadata.
 */
const studioConfig = defineComposition({
  id: 'StudioIntegration',
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 240,
  schema: {
    preset: {
      type: 'string',
      default: 'cinematic',
      description: 'Motion preset to apply',
    },
    accentColor: {
      type: 'string',
      default: '#3B82F6',
      description: 'Primary accent color',
    },
  },
});

/**
 * PresetShowcase — Shows a single preset with its token values.
 */
const PresetShowcase: React.FC<{
  presetName: string;
  color: string;
}> = ({ presetName, color }) => {
  const preset = getPreset(presetName as any);

  return (
    <div
      style={{
        ...CARD_STYLE,
        borderColor: `${color}40`,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 700, color, marginBottom: 12 }}>
        {presetName}
      </div>
      {preset && (
        <div
          style={{
            fontSize: 14,
            color: '#94A3B8',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <div>Duration: {JSON.stringify(preset.duration)}</div>
          <div>Ease: {JSON.stringify(preset.ease)}</div>
        </div>
      )}
    </div>
  );
};

/**
 * TokenDemoPanel — Demonstrates useStudioTokens override behavior.
 */
const TokenDemoPanel: React.FC = () => {
  // useStudioTokens merges Studio prop overrides into the token context.
  // When running in Remotion Studio, users can adjust these via the props panel.
  const tokens = useStudioTokens({
    duration: { fast: 8, normal: 15, slow: 30 },
  });

  return (
    <div style={{ ...CARD_STYLE, maxWidth: 600 }}>
      <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 16, color: '#3B82F6' }}>
        useStudioTokens
      </div>
      <div
        style={{
          fontSize: 14,
          color: '#94A3B8',
          textAlign: 'left',
          fontFamily: "'SF Mono', 'Fira Code', monospace",
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          borderRadius: 8,
          padding: 16,
          lineHeight: 1.8,
        }}
      >
        <div>{'// Override tokens via Studio props panel'}</div>
        <div style={{ color: '#7DD3FC' }}>
          {'const tokens = useStudioTokens({'}
        </div>
        <div style={{ color: '#A5B4FC', paddingLeft: 16 }}>
          {'duration: { fast: 8, normal: 15, slow: 30 }'}
        </div>
        <div style={{ color: '#7DD3FC' }}>{'});'}</div>
        <div style={{ marginTop: 8, color: '#6EE7B7' }}>
          {`// Active: fast=${tokens.duration.fast}, normal=${tokens.duration.normal}, slow=${tokens.duration.slow}`}
        </div>
      </div>
    </div>
  );
};

export const StudioIntegration: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        {/* ── Scene 1: useStudioTokens demo ── */}
        <Sequence from={0} durationInFrames={90}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>useStudioTokens</div>
            <FadeIn duration="normal">
              <TokenDemoPanel />
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: Presets gallery ── */}
        <Sequence from={90} durationInFrames={90}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>Motion Presets</div>
            <div
              style={{
                display: 'flex',
                gap: 24,
                flexWrap: 'wrap',
                justifyContent: 'center',
                maxWidth: 1200,
              }}
            >
              {[
                { name: 'cinematic', color: '#3B82F6' },
                { name: 'energetic', color: '#EF4444' },
                { name: 'minimal', color: '#94A3B8' },
                { name: 'playful', color: '#F59E0B' },
              ].map(({ name, color }, i) => (
                <Motion key={name} enter="fadeIn" delay={i * 5} duration="fast">
                  <PresetShowcase presetName={name} color={color} />
                </Motion>
              ))}
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: defineComposition ── */}
        <Sequence from={180} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>defineComposition</div>
            <FadeIn duration="normal">
              <div style={{ ...CARD_STYLE, maxWidth: 700 }}>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    marginBottom: 16,
                    color: '#8B5CF6',
                  }}
                >
                  Typed Composition Config
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: '#94A3B8',
                    textAlign: 'left',
                    fontFamily: "'SF Mono', 'Fira Code', monospace",
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    borderRadius: 8,
                    padding: 16,
                    lineHeight: 1.8,
                  }}
                >
                  <div style={{ color: '#7DD3FC' }}>{'defineComposition({'}</div>
                  <div style={{ paddingLeft: 16, color: '#A5B4FC' }}>
                    {`id: '${studioConfig.id}',`}
                  </div>
                  <div style={{ paddingLeft: 16, color: '#A5B4FC' }}>
                    {`width: ${studioConfig.width}, height: ${studioConfig.height},`}
                  </div>
                  <div style={{ paddingLeft: 16, color: '#A5B4FC' }}>
                    {`fps: ${studioConfig.fps},`}
                  </div>
                  <div style={{ paddingLeft: 16, color: '#A5B4FC' }}>
                    {`durationInFrames: ${studioConfig.durationInFrames},`}
                  </div>
                  <div style={{ paddingLeft: 16, color: '#6EE7B7' }}>
                    {'schema: { preset, accentColor }'}
                  </div>
                  <div style={{ color: '#7DD3FC' }}>{'});'}</div>
                </div>
              </div>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
