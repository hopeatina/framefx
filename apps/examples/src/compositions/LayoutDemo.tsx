import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { MographProvider, FadeIn } from '@framefx/core';
import {
  VStack,
  HStack,
  Grid,
  SafeArea,
  Split,
  Columns,
  getAspectDimensions,
} from '@framefx/layout';

/**
 * LayoutDemo — Demonstrates layout components from @framefx/layout.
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
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Inter, system-ui, sans-serif',
  color: '#FFFFFF',
};

const BOX: React.CSSProperties = {
  borderRadius: 12,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 18,
  fontWeight: 600,
  color: '#FFFFFF',
  fontFamily: 'Inter, system-ui, sans-serif',
};

const colorAt = (i: number) =>
  ['#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B', '#EF4444'][i % 6];

export const LayoutDemo: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        {/* ── Scene 1: HStack + VStack ── */}
        <Sequence from={0} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>01 / HStack + VStack</div>
            <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
              <HStack gap={24}>
                <VStack gap={16}>
                  <div style={{ ...BOX, backgroundColor: colorAt(0), width: 200, height: 120 }}>
                    VStack 1
                  </div>
                  <div style={{ ...BOX, backgroundColor: colorAt(1), width: 200, height: 120 }}>
                    VStack 2
                  </div>
                </VStack>
                <VStack gap={16}>
                  <div style={{ ...BOX, backgroundColor: colorAt(2), width: 200, height: 120 }}>
                    VStack 3
                  </div>
                  <div style={{ ...BOX, backgroundColor: colorAt(3), width: 200, height: 120 }}>
                    VStack 4
                  </div>
                </VStack>
                <VStack gap={16}>
                  <div style={{ ...BOX, backgroundColor: colorAt(4), width: 200, height: 120 }}>
                    VStack 5
                  </div>
                  <div style={{ ...BOX, backgroundColor: colorAt(5), width: 200, height: 120 }}>
                    VStack 6
                  </div>
                </VStack>
              </HStack>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: Grid ── */}
        <Sequence from={SCENE} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>02 / Grid</div>
            <FadeIn duration="slower" ease="easeInOut" style={{ ...CENTER, padding: 80 }}>
              <Grid columns={3} gap={16} style={{ width: '100%' }}>
                {Array.from({ length: 6 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      ...BOX,
                      backgroundColor: colorAt(i),
                      height: 160,
                    }}
                  >
                    Cell {i + 1}
                  </div>
                ))}
              </Grid>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: SafeArea ── */}
        <Sequence from={SCENE * 2} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>03 / SafeArea</div>
            <AbsoluteFill
              style={{ border: '3px dashed rgba(239, 68, 68, 0.4)' }}
            >
              <SafeArea>
                <AbsoluteFill
                  style={{
                    border: '3px dashed rgba(59, 130, 246, 0.6)',
                    ...CENTER,
                    fontFamily: 'Inter, system-ui, sans-serif',
                    color: '#FFFFFF',
                    fontSize: 28,
                    fontWeight: 600,
                  }}
                >
                  <FadeIn duration="slower" ease="easeInOut" style={CENTER}>
                    <div style={{ textAlign: 'center' }}>
                      <div>Content Inside SafeArea</div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 400,
                          color: '#64748B',
                          marginTop: 12,
                        }}
                      >
                        Red = screen edge &middot; Blue = safe zone
                      </div>
                    </div>
                  </FadeIn>
                </AbsoluteFill>
              </SafeArea>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Split ── */}
        <Sequence from={SCENE * 3} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>04 / Split</div>
            <FadeIn duration="slower" ease="easeInOut">
              <Split>
                <AbsoluteFill
                  style={{
                    backgroundColor: '#1E3A5F',
                    ...CENTER,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    fontFamily: 'Inter, system-ui, sans-serif',
                  }}
                >
                  Left Panel
                </AbsoluteFill>
                <AbsoluteFill
                  style={{
                    backgroundColor: '#3B1764',
                    ...CENTER,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    fontFamily: 'Inter, system-ui, sans-serif',
                  }}
                >
                  Right Panel
                </AbsoluteFill>
              </Split>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Columns + Aspect Presets ── */}
        <Sequence from={SCENE * 4} durationInFrames={SCENE}>
          <AbsoluteFill>
            <div style={LABEL}>05 / Columns + Aspect Presets</div>
            <FadeIn
              duration="slower" ease="easeInOut"
              style={{
                ...CENTER,
                flexDirection: 'column',
                gap: 48,
                padding: 80,
              }}
            >
              <Columns count={3} gap={24} style={{ width: '100%' }}>
                {(['16:9', '9:16', '1:1'] as const).map((preset) => {
                  const dims = getAspectDimensions(preset);
                  return (
                    <div
                      key={preset}
                      style={{
                        ...BOX,
                        backgroundColor: 'rgba(59, 130, 246, 0.15)',
                        border: '2px solid rgba(59, 130, 246, 0.3)',
                        flexDirection: 'column',
                        gap: 8,
                        padding: 24,
                        height: 200,
                      }}
                    >
                      <div style={{ fontSize: 24, fontWeight: 700 }}>{preset}</div>
                      <div style={{ fontSize: 14, color: '#64748B' }}>
                        {dims.width} x {dims.height}
                      </div>
                    </div>
                  );
                })}
              </Columns>
            </FadeIn>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
