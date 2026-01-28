import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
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

const SCENE = 90; // frames per scene (3s at 30fps)

const CENTER: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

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

const BOX: React.CSSProperties = {
  width: 220,
  height: 220,
  borderRadius: 20,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 20,
  fontWeight: 600,
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

export const BasicMotion: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        {/* ── Scene 1: FadeIn ── */}
        <Sequence from={0} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>01 / FadeIn</div>
            <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
              <div style={{ ...BOX, backgroundColor: '#3B82F6' }}>
                Fade In
              </div>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: SlideUp ── */}
        <Sequence from={SCENE} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>02 / SlideUp</div>
            <SlideUp duration="slower" ease="easeInOut" style={CENTER}>
              <div style={{ ...BOX, backgroundColor: '#8B5CF6' }}>
                Slide Up
              </div>
            </SlideUp>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: SlideRight ── */}
        <Sequence from={SCENE * 2} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>03 / SlideRight</div>
            <SlideRight duration="slower" ease="easeInOut" style={CENTER}>
              <div style={{ ...BOX, backgroundColor: '#EC4899' }}>
                Slide Right
              </div>
            </SlideRight>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: ScaleIn + BlurIn side by side ── */}
        <Sequence from={SCENE * 3} durationInFrames={SCENE}>
          <AbsoluteFill style={{ ...CENTER, flexDirection: 'row', gap: 48 }}>
            <div style={LABEL}>04 / ScaleIn + BlurIn</div>
            <ScaleIn duration="slower" ease="easeInOut" fill={false}>
              <div style={{ ...BOX, backgroundColor: '#10B981' }}>
                Scale In
              </div>
            </ScaleIn>
            <BlurIn duration="slower" ease="easeInOut" fill={false}>
              <div style={{ ...BOX, backgroundColor: '#F59E0B' }}>
                Blur In
              </div>
            </BlurIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Motion with stagger ── */}
        <Sequence from={SCENE * 4} durationInFrames={SCENE}>
          <AbsoluteFill
            style={{ ...CENTER, flexDirection: 'column', gap: 20 }}
          >
            <div style={LABEL}>05 / Motion Stagger</div>
            {['First', 'Second', 'Third', 'Fourth'].map((text, i) => (
              <Motion
                key={text}
                enter="fade-up"
                delay={i * 10}
                duration="slower"
                ease="easeInOut"
                fill={false}
              >
                <div
                  style={{
                    padding: '14px 48px',
                    borderRadius: 12,
                    backgroundColor: `hsl(${220 + i * 30}, 70%, 55%)`,
                    fontSize: 22,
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
