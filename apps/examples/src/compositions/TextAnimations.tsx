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
 *
 * Showcases:
 * - AnimatedText: simple animated text entry
 * - SplitText: per-character / per-word animation
 * - Counter: animated number counting
 * - Typewriter: typing effect
 * - TextReveal: directional text reveal
 * - Subtitle: timed subtitle overlay
 * - FontLoader: loading custom Google Fonts
 * - FitText: auto-sizing text to fit a container
 */

const LABEL_STYLE: React.CSSProperties = {
  position: 'absolute',
  top: 32,
  left: 48,
  fontSize: 24,
  fontWeight: 500,
  color: '#94A3B8',
  fontFamily: 'Inter, system-ui, sans-serif',
};

const CENTER_STYLE: React.CSSProperties = {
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
            { family: 'Inter', weight: '400;500;600;700' },
            { family: 'Playfair Display', weight: '700' },
          ]}
        />

        {/* ── Scene 1: AnimatedText ── */}
        <Sequence from={0} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>AnimatedText</div>
            <AnimatedText
              text="Hello, FrameFX!"
              animation="fadeIn"
              style={{ fontSize: 64, fontWeight: 700 }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: SplitText by character ── */}
        <Sequence from={60} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>SplitText (by character)</div>
            <SplitText
              text="Character Split"
              splitBy="character"
              animation="fadeUp"
              style={{ fontSize: 56, fontWeight: 600 }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: SplitText by word ── */}
        <Sequence from={120} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>SplitText (by word)</div>
            <SplitText
              text="Each Word Animates Individually"
              splitBy="word"
              animation="fadeUp"
              style={{ fontSize: 48, fontWeight: 600 }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Counter ── */}
        <Sequence from={180} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>Counter</div>
            <div style={{ display: 'flex', gap: 64, alignItems: 'flex-end' }}>
              <div style={{ textAlign: 'center' }}>
                <Counter
                  from={0}
                  to={1000}
                  style={{ fontSize: 72, fontWeight: 700, color: '#3B82F6' }}
                />
                <div style={{ fontSize: 20, color: '#94A3B8', marginTop: 8 }}>
                  Users
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Counter
                  from={0}
                  to={99.9}
                  format="percentage"
                  style={{ fontSize: 72, fontWeight: 700, color: '#10B981' }}
                />
                <div style={{ fontSize: 20, color: '#94A3B8', marginTop: 8 }}>
                  Uptime
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Typewriter ── */}
        <Sequence from={240} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>Typewriter</div>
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
        <Sequence from={300} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>TextReveal</div>
            <TextReveal
              text="Revealed from Below"
              direction="up"
              style={{ fontSize: 64, fontWeight: 700 }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 7: FitText ── */}
        <Sequence from={360} durationInFrames={60}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>FitText</div>
            <FadeIn duration="normal">
              <div
                style={{
                  width: 800,
                  border: '2px dashed rgba(148, 163, 184, 0.3)',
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

        {/* ── Scene 8: Subtitle ── */}
        <Sequence from={0} durationInFrames={360}>
          <Subtitle
            entries={[
              { startFrame: 0, endFrame: 55, text: 'AnimatedText fades in smoothly' },
              { startFrame: 60, endFrame: 115, text: 'Characters animate one by one' },
              { startFrame: 120, endFrame: 175, text: 'Words can also be split apart' },
              { startFrame: 180, endFrame: 235, text: 'Numbers count up with easing' },
              { startFrame: 240, endFrame: 295, text: 'Typewriter effect types each character' },
              { startFrame: 300, endFrame: 355, text: 'TextReveal slides text into view' },
            ]}
            style={{
              fontSize: 24,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              padding: '8px 24px',
              borderRadius: 8,
            }}
            position="bottom"
          />
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
