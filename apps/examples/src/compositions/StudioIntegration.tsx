import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { z } from 'zod';
import { MographProvider, FadeIn, Motion } from '@framefx/core';
import {
  useStudioTokens,
  getPreset,
  defineComposition,
} from '@framefx/studio';

/**
 * StudioIntegration — Demonstrates @framefx/studio features.
 */

const SCENE = 90;

const LABEL: React.CSSProperties = {
  position: 'absolute',
  top: 40,
  left: 0,
  right: 0,
  textAlign: 'center',
  fontSize: 14,
  fontWeight: 500,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#64748B',
  fontFamily: 'Inter, system-ui, sans-serif',
  zIndex: 10,
};

const CENTER: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

const CARD: React.CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: 16,
  padding: '32px 48px',
  textAlign: 'center' as const,
};

const studioConfig = defineComposition({
  id: 'StudioIntegration',
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: SCENE * 3,
  schema: z.object({
    preset: z.string().default('cinematic'),
    accentColor: z.string().default('#3B82F6'),
  }) as any,
});

const PresetShowcase: React.FC<{
  presetName: string;
  color: string;
}> = ({ presetName, color }) => {
  const preset = getPreset(presetName as any);
  return (
    <div style={{ ...CARD, borderColor: `${color}40` }}>
      <div style={{ fontSize: 28, fontWeight: 700, color, marginBottom: 12 }}>
        {presetName}
      </div>
      {preset && (
        <div
          style={{
            fontSize: 14,
            color: '#64748B',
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

const TokenDemoPanel: React.FC = () => {
  const tokens = useStudioTokens();
  const fast = tokens?.duration?.fast ?? 8;
  const normal = tokens?.duration?.normal ?? 15;
  const slow = tokens?.duration?.slow ?? 30;

  return (
    <div style={{ ...CARD, maxWidth: 600 }}>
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
          {`// Active: fast=${fast}, normal=${normal}, slow=${slow}`}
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
        <Sequence from={0} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>01 / useStudioTokens</div>
            <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
              <TokenDemoPanel />
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: Presets gallery ── */}
        <Sequence from={SCENE} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>02 / Motion Presets</div>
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
                <Motion key={name} enter="fade" delay={i * 10} duration="slower" ease="easeInOut" fill={false}>
                  <PresetShowcase presetName={name} color={color} />
                </Motion>
              ))}
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: defineComposition ── */}
        <Sequence from={SCENE * 2} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>03 / defineComposition</div>
            <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
              <div style={{ ...CARD, maxWidth: 700 }}>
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
