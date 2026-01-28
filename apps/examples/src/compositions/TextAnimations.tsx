import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { MographProvider, FadeIn } from '@framefx/core';
import {
  AnimatedText,
  SplitText,
  Counter,
  Typewriter,
  TextReveal,
  Subtitle,
  FontLoader,
  FitText,
} from '@framefx/text';

/**
 * TextAnimations — Demonstrates all text components from @framefx/text.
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

export const TextAnimations: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        <FontLoader
          fonts={[
            { family: 'Inter', weights: [400, 500, 600, 700] },
            { family: 'Playfair Display', weights: [700] },
          ]}
        >{null}</FontLoader>

        {/* ── Scene 1: AnimatedText ── */}
        <Sequence from={0} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>01 / AnimatedText</div>
            <AnimatedText
              animation="fade"
              style={{ fontSize: 64, fontWeight: 700 }}
            >
              Hello, FrameFX!
            </AnimatedText>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: SplitText by character ── */}
        <Sequence from={SCENE} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>02 / SplitText (Character)</div>
            <SplitText
              by="char"
              animation="fade-up"
              style={{ fontSize: 56, fontWeight: 600 }}
            >
              Character Split
            </SplitText>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: SplitText by word ── */}
        <Sequence from={SCENE * 2} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>03 / SplitText (Word)</div>
            <SplitText
              by="word"
              animation="fade-up"
              style={{ fontSize: 48, fontWeight: 600 }}
            >
              Each Word Animates Individually
            </SplitText>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Counter ── */}
        <Sequence from={SCENE * 3} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>04 / Counter</div>
            <div style={{ display: 'flex', gap: 80, alignItems: 'flex-end' }}>
              <div style={{ textAlign: 'center' }}>
                <Counter
                  from={0}
                  to={1000}
                  style={{ fontSize: 72, fontWeight: 700, color: '#3B82F6' }}
                />
                <div style={{ fontSize: 18, color: '#64748B', marginTop: 8 }}>
                  Users
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Counter
                  from={0}
                  to={99.9}
                  decimals={1}
                  format="percent"
                  style={{ fontSize: 72, fontWeight: 700, color: '#10B981' }}
                />
                <div style={{ fontSize: 18, color: '#64748B', marginTop: 8 }}>
                  Uptime
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Typewriter ── */}
        <Sequence from={SCENE * 4} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>05 / Typewriter</div>
            <Typewriter
              text="The quick brown fox jumps over the lazy dog."
              style={{
                fontSize: 42,
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                maxWidth: 900,
                textAlign: 'center',
                lineHeight: 1.4,
              }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 6: TextReveal ── */}
        <Sequence from={SCENE * 5} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>06 / TextReveal</div>
            <TextReveal
              text="Revealed from Below"
              direction="up"
              style={{ fontSize: 64, fontWeight: 700 }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 7: FitText ── */}
        <Sequence from={SCENE * 6} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>07 / FitText</div>
            <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
              <div
                style={{
                  width: 800,
                  border: '2px dashed rgba(148, 163, 184, 0.2)',
                  borderRadius: 16,
                  padding: 32,
                }}
              >
                <FitText width={736}>
                  This text automatically scales to fit its container width
                </FitText>
              </div>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Subtitle overlay ── */}
        <Sequence from={0} durationInFrames={SCENE * 7}>
          <Subtitle
            entries={[
              { startFrame: 0, endFrame: SCENE - 5, text: 'AnimatedText fades in smoothly' },
              { startFrame: SCENE, endFrame: SCENE * 2 - 5, text: 'Characters animate one by one' },
              { startFrame: SCENE * 2, endFrame: SCENE * 3 - 5, text: 'Words can also be split apart' },
              { startFrame: SCENE * 3, endFrame: SCENE * 4 - 5, text: 'Numbers count up with easing' },
              { startFrame: SCENE * 4, endFrame: SCENE * 5 - 5, text: 'Typewriter effect types each character' },
              { startFrame: SCENE * 5, endFrame: SCENE * 6 - 5, text: 'TextReveal slides text into view' },
              { startFrame: SCENE * 6, endFrame: SCENE * 7 - 5, text: 'FitText scales to fill its container' },
            ]}
            fontSize={22}
            backgroundOpacity={0.7}
            position="bottom"
            textStyle={{
              padding: '8px 24px',
              borderRadius: 8,
            }}
          />
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
