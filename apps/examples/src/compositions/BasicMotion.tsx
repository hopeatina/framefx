import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import {
  MographProvider,
  FadeIn,
  SlideUp,
  SlideRight,
  ScaleIn,
  BlurIn,
  Motion,
} from '@framefx/core';

/**
 * BasicMotion — Demonstrates core animation primitives from @framefx/core.
 *
 * Shows FadeIn, SlideUp, SlideRight, ScaleIn, BlurIn, and the Motion
 * component with stagger to orchestrate multiple elements entering together.
 */

const SECTION_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

const LABEL_STYLE: React.CSSProperties = {
  position: 'absolute',
  top: 32,
  left: 48,
  fontSize: 28,
  fontWeight: 500,
  color: '#94A3B8',
  fontFamily: 'Inter, system-ui, sans-serif',
};

const BOX_STYLE: React.CSSProperties = {
  width: 200,
  height: 200,
  borderRadius: 16,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 22,
  fontWeight: 600,
  fontFamily: 'Inter, system-ui, sans-serif',
};

export const BasicMotion: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        {/* ── Scene 1: FadeIn ── */}
        <Sequence from={0} durationInFrames={60}>
          <AbsoluteFill style={SECTION_STYLE}>
            <div style={LABEL_STYLE}>FadeIn</div>
            <FadeIn duration="normal">
              <div
                style={{
                  ...BOX_STYLE,
                  backgroundColor: '#3B82F6',
                }}
              >
                Fade In
              </div>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: SlideUp ── */}
        <Sequence from={60} durationInFrames={60}>
          <AbsoluteFill style={SECTION_STYLE}>
            <div style={LABEL_STYLE}>SlideUp</div>
            <SlideUp duration="normal">
              <div
                style={{
                  ...BOX_STYLE,
                  backgroundColor: '#8B5CF6',
                }}
              >
                Slide Up
              </div>
            </SlideUp>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: SlideRight ── */}
        <Sequence from={120} durationInFrames={60}>
          <AbsoluteFill style={SECTION_STYLE}>
            <div style={LABEL_STYLE}>SlideRight</div>
            <SlideRight duration="normal">
              <div
                style={{
                  ...BOX_STYLE,
                  backgroundColor: '#EC4899',
                }}
              >
                Slide Right
              </div>
            </SlideRight>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: ScaleIn & BlurIn side by side ── */}
        <Sequence from={180} durationInFrames={60}>
          <AbsoluteFill
            style={{
              ...SECTION_STYLE,
              gap: 48,
            }}
          >
            <div style={LABEL_STYLE}>ScaleIn + BlurIn</div>
            <ScaleIn duration="normal">
              <div
                style={{
                  ...BOX_STYLE,
                  backgroundColor: '#10B981',
                }}
              >
                Scale In
              </div>
            </ScaleIn>
            <BlurIn duration="normal">
              <div
                style={{
                  ...BOX_STYLE,
                  backgroundColor: '#F59E0B',
                }}
              >
                Blur In
              </div>
            </BlurIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Motion with stagger ── */}
        <Sequence from={240} durationInFrames={60}>
          <AbsoluteFill
            style={{
              ...SECTION_STYLE,
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <div style={LABEL_STYLE}>Motion with stagger</div>
            {['First', 'Second', 'Third', 'Fourth'].map((text, i) => (
              <Motion
                key={text}
                enter="slideUp"
                delay={i * 5}
                duration="fast"
              >
                <div
                  style={{
                    padding: '16px 48px',
                    borderRadius: 12,
                    backgroundColor: `hsl(${220 + i * 30}, 70%, 55%)`,
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    fontFamily: 'Inter, system-ui, sans-serif',
                  }}
                >
                  {text} Element
                </div>
              </Motion>
            ))}
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
