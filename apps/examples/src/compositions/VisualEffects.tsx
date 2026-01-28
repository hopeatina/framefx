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
  Background,
  TokenGlow,
  TokenVignette,
  TokenGradient,
} from '@framefx/fx';

/**
 * VisualEffects — Demonstrates visual effect components from @framefx/fx.
 *
 * Showcases both basic effects and token-aware variants:
 * - Noise: film grain / noise overlay
 * - Gradient: animated color gradient backgrounds
 * - Glow: glowing highlight effect
 * - Vignette: edge darkening
 * - ChromaticAberration: RGB channel split
 * - Scanlines: retro CRT scanline overlay
 * - Pattern: repeating pattern backgrounds (dots, grid, etc.)
 * - Background: configurable scene backgrounds
 * - TokenGlow, TokenVignette, TokenGradient: token-aware variants
 */

const LABEL_STYLE: React.CSSProperties = {
  position: 'absolute',
  top: 32,
  left: 48,
  fontSize: 24,
  fontWeight: 500,
  color: '#FFFFFF',
  fontFamily: 'Inter, system-ui, sans-serif',
  zIndex: 10,
  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
};

const CENTER_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

const TITLE_STYLE: React.CSSProperties = {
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
        <Sequence from={0} durationInFrames={60}>
          <AbsoluteFill>
            <Gradient
              colors={['#1E3A5F', '#2D1B69', '#1E3A5F']}
              angle={135}
              animate
            />
            <Noise intensity={0.15} />
            <AbsoluteFill style={CENTER_STYLE}>
              <div style={LABEL_STYLE}>Noise + Gradient</div>
              <div style={TITLE_STYLE}>Film Grain Overlay</div>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: Glow + Vignette ── */}
        <Sequence from={60} durationInFrames={60}>
          <AbsoluteFill>
            <Background color="#0A0A1A" />
            <Vignette intensity={0.6} color="#000000" />
            <AbsoluteFill style={CENTER_STYLE}>
              <div style={LABEL_STYLE}>Glow + Vignette</div>
              <Glow color="#3B82F6" intensity={0.8} radius={40}>
                <div style={TITLE_STYLE}>Glowing Text</div>
              </Glow>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: ChromaticAberration ── */}
        <Sequence from={120} durationInFrames={60}>
          <AbsoluteFill>
            <Background color="#1A0A2E" />
            <AbsoluteFill style={CENTER_STYLE}>
              <div style={LABEL_STYLE}>ChromaticAberration</div>
              <ChromaticAberration offset={4}>
                <div style={{ ...TITLE_STYLE, fontSize: 72 }}>RGB Split</div>
              </ChromaticAberration>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Scanlines ── */}
        <Sequence from={180} durationInFrames={60}>
          <AbsoluteFill>
            <Gradient colors={['#1B2838', '#0D1117']} angle={180} />
            <Scanlines spacing={4} opacity={0.3} />
            <AbsoluteFill style={CENTER_STYLE}>
              <div style={LABEL_STYLE}>Scanlines</div>
              <div style={TITLE_STYLE}>Retro CRT Effect</div>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Pattern ── */}
        <Sequence from={240} durationInFrames={60}>
          <AbsoluteFill>
            <Background color="#0F172A" />
            <Pattern type="dots" size={20} color="rgba(59, 130, 246, 0.2)" />
            <AbsoluteFill style={CENTER_STYLE}>
              <div style={LABEL_STYLE}>Pattern (dots)</div>
              <FadeIn duration="normal">
                <div style={TITLE_STYLE}>Dot Pattern Background</div>
              </FadeIn>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 6: Token-aware effects ── */}
        <Sequence from={300} durationInFrames={60}>
          <AbsoluteFill>
            <TokenGradient
              colors={['#1E40AF', '#7C3AED', '#DB2777']}
              speed="normal"
            />
            <TokenVignette intensity="medium" />
            <AbsoluteFill style={CENTER_STYLE}>
              <div style={LABEL_STYLE}>Token-Aware Effects</div>
              <TokenGlow intensity="medium" color="#FFFFFF">
                <div style={TITLE_STYLE}>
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
