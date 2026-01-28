import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { MographProvider, FadeIn } from '@framefx/core';
import {
  Noise,
  Gradient,
  Glow,
  Vignette,
  ChromaticAberration,
  Scanlines,
  Pattern,
  TokenGlow,
  TokenVignette,
  TokenGradient,
} from '@framefx/fx';

/**
 * VisualEffects — Demonstrates visual effect components from @framefx/fx.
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
  color: '#FFFFFF',
  fontFamily: 'Inter, system-ui, sans-serif',
  zIndex: 10,
  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
};

const CENTER: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

const TITLE: React.CSSProperties = {
  fontSize: 56,
  fontWeight: 700,
  textAlign: 'center' as const,
  textShadow: '0 4px 16px rgba(0,0,0,0.4)',
  zIndex: 5,
};

export const VisualEffects: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        {/* ── Scene 1: Noise + Gradient ── */}
        <Sequence from={0} durationInFrames={SCENE}>
          <AbsoluteFill>
            <Gradient
              colors={['#1E3A5F', '#2D1B69', '#1E3A5F']}
              angle={135}
              animate
            />
            <Noise intensity={0.15} />
            <AbsoluteFill style={CENTER}>
              <div style={LABEL}>01 / Noise + Gradient</div>
              <div style={TITLE}>Film Grain Overlay</div>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: Glow + Vignette ── */}
        <Sequence from={SCENE} durationInFrames={SCENE}>
          <AbsoluteFill>
            <AbsoluteFill style={{ backgroundColor: '#0A0A1A' }} />
            <Vignette intensity={0.6} color="#000000" />
            <AbsoluteFill style={CENTER}>
              <div style={LABEL}>02 / Glow + Vignette</div>
              <Glow color="#3B82F6" intensity={40} opacity={0.8}>
                <div style={TITLE}>Glowing Text</div>
              </Glow>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: ChromaticAberration ── */}
        <Sequence from={SCENE * 2} durationInFrames={SCENE}>
          <AbsoluteFill>
            <AbsoluteFill style={{ backgroundColor: '#1A0A2E' }} />
            <AbsoluteFill style={CENTER}>
              <div style={LABEL}>03 / ChromaticAberration</div>
              <ChromaticAberration offset={4}>
                <div style={{ ...TITLE, fontSize: 72 }}>RGB Split</div>
              </ChromaticAberration>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Scanlines ── */}
        <Sequence from={SCENE * 3} durationInFrames={SCENE}>
          <AbsoluteFill>
            <Gradient colors={['#1B2838', '#0D1117']} angle={180} />
            <Scanlines gap={4} opacity={0.3} />
            <AbsoluteFill style={CENTER}>
              <div style={LABEL}>04 / Scanlines</div>
              <div style={TITLE}>Retro CRT Effect</div>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Pattern ── */}
        <Sequence from={SCENE * 4} durationInFrames={SCENE}>
          <AbsoluteFill>
            <AbsoluteFill style={{ backgroundColor: '#0F172A' }} />
            <Pattern type="dots" scale={20} color="rgba(59, 130, 246, 0.2)" />
            <AbsoluteFill style={CENTER}>
              <div style={LABEL}>05 / Pattern (Dots)</div>
              <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
                <div style={TITLE}>Dot Pattern Background</div>
              </FadeIn>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 6: Token-aware effects ── */}
        <Sequence from={SCENE * 5} durationInFrames={SCENE}>
          <AbsoluteFill>
            <TokenGradient
              colors={['#1E40AF', '#7C3AED', '#DB2777']}
              speed="medium"
            />
            <TokenVignette intensity="medium" />
            <AbsoluteFill style={CENTER}>
              <div style={LABEL}>06 / Token-Aware Effects</div>
              <TokenGlow intensity="soft" color="#FFFFFF">
                <div style={TITLE}>
                  Design Token Integration
                </div>
              </TokenGlow>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
