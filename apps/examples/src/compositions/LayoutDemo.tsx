import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { MographProvider, FadeIn, SlideUp } from '@framefx/core';
import {
  Stack,
  VStack,
  HStack,
  Grid,
  SafeArea,
  Split,
  ResponsiveLayout,
  Letterbox,
  Columns,
  aspectPresets,
  getAspectDimensions,
} from '@framefx/layout';

/**
 * LayoutDemo — Demonstrates layout components from @framefx/layout.
 *
 * Showcases:
 * - Stack / VStack / HStack: flexbox stack layouts
 * - Grid: CSS grid layout
 * - SafeArea: title-safe / action-safe margins
 * - Split: two-panel split layout
 * - ResponsiveLayout: breakpoint-based responsive layout
 * - Letterbox: pillarbox/letterbox for aspect ratio fitting
 * - Columns: multi-column text/content layout
 * - aspectPresets: predefined aspect ratio configurations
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
        <Sequence from={0} durationInFrames={60}>
          <AbsoluteFill>
            <div style={LABEL_STYLE}>HStack + VStack</div>
            <AbsoluteFill
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FadeIn duration="normal">
                <HStack gap={24}>
                  <VStack gap={16}>
                    <div style={{ ...BOX, backgroundColor: colorAt(0), width: 200, height: 120, }}>
                      VStack 1
                    </div>
                    <div style={{ ...BOX, backgroundColor: colorAt(1), width: 200, height: 120, }}>
                      VStack 2
                    </div>
                  </VStack>
                  <VStack gap={16}>
                    <div style={{ ...BOX, backgroundColor: colorAt(2), width: 200, height: 120, }}>
                      VStack 3
                    </div>
                    <div style={{ ...BOX, backgroundColor: colorAt(3), width: 200, height: 120, }}>
                      VStack 4
                    </div>
                  </VStack>
                  <VStack gap={16}>
                    <div style={{ ...BOX, backgroundColor: colorAt(4), width: 200, height: 120, }}>
                      VStack 5
                    </div>
                    <div style={{ ...BOX, backgroundColor: colorAt(5), width: 200, height: 120, }}>
                      VStack 6
                    </div>
                  </VStack>
                </HStack>
              </FadeIn>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: Grid ── */}
        <Sequence from={60} durationInFrames={60}>
          <AbsoluteFill>
            <div style={LABEL_STYLE}>Grid</div>
            <AbsoluteFill
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 80,
              }}
            >
              <FadeIn duration="normal">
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
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: SafeArea ── */}
        <Sequence from={120} durationInFrames={60}>
          <AbsoluteFill>
            <div style={LABEL_STYLE}>SafeArea</div>
            {/* Outer area with visible border to show safe margins */}
            <AbsoluteFill
              style={{
                border: '3px dashed rgba(239, 68, 68, 0.4)',
              }}
            >
              <SafeArea>
                <AbsoluteFill
                  style={{
                    border: '3px dashed rgba(59, 130, 246, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Inter, system-ui, sans-serif',
                    color: '#FFFFFF',
                    fontSize: 28,
                    fontWeight: 600,
                  }}
                >
                  <FadeIn duration="normal">
                    <div style={{ textAlign: 'center' }}>
                      <div>Content Inside SafeArea</div>
                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 400,
                          color: '#94A3B8',
                          marginTop: 12,
                        }}
                      >
                        Red = screen edge, Blue = safe zone
                      </div>
                    </div>
                  </FadeIn>
                </AbsoluteFill>
              </SafeArea>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Split ── */}
        <Sequence from={180} durationInFrames={60}>
          <AbsoluteFill>
            <div style={LABEL_STYLE}>Split</div>
            <FadeIn duration="normal">
              <Split
                left={
                  <AbsoluteFill
                    style={{
                      backgroundColor: '#1E3A5F',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 32,
                      fontWeight: 600,
                      color: '#FFFFFF',
                      fontFamily: 'Inter, system-ui, sans-serif',
                    }}
                  >
                    Left Panel
                  </AbsoluteFill>
                }
                right={
                  <AbsoluteFill
                    style={{
                      backgroundColor: '#3B1764',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 32,
                      fontWeight: 600,
                      color: '#FFFFFF',
                      fontFamily: 'Inter, system-ui, sans-serif',
                    }}
                  >
                    Right Panel
                  </AbsoluteFill>
                }
              />
            </FadeIn>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Columns + Aspect Presets ── */}
        <Sequence from={240} durationInFrames={60}>
          <AbsoluteFill>
            <div style={LABEL_STYLE}>Columns + Aspect Presets</div>
            <AbsoluteFill
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 80,
                gap: 48,
              }}
            >
              <FadeIn duration="normal">
                <Columns count={3} gap={24} style={{ width: '100%' }}>
                  {(['16:9', '9:16', '1:1'] as const).map((preset) => {
                    const dims = getAspectDimensions(preset, 240);
                    return (
                      <div
                        key={preset}
                        style={{
                          ...BOX,
                          backgroundColor: 'rgba(59, 130, 246, 0.2)',
                          border: '2px solid rgba(59, 130, 246, 0.4)',
                          flexDirection: 'column',
                          gap: 8,
                          padding: 24,
                          height: 200,
                        }}
                      >
                        <div style={{ fontSize: 24, fontWeight: 700 }}>{preset}</div>
                        <div style={{ fontSize: 14, color: '#94A3B8' }}>
                          {dims.width} x {dims.height}
                        </div>
                      </div>
                    );
                  })}
                </Columns>
              </FadeIn>
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
