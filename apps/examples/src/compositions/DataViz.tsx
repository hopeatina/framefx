import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { MographProvider } from '@framefx/core';
import {
  BarChart,
  LineChart,
  PieChart,
  ProgressBar,
  Stat,
  Countdown,
} from '@framefx/recipes';

/**
 * DataViz — Demonstrates data visualization components from @framefx/recipes.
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

export const DataViz: React.FC = () => {
  return (
    <MographProvider>
      <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
        {/* ── Scene 1: BarChart ── */}
        <Sequence from={0} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>01 / BarChart</div>
            <BarChart
              data={[
                { label: 'Q1', value: 42, color: '#3B82F6' },
                { label: 'Q2', value: 68, color: '#8B5CF6' },
                { label: 'Q3', value: 55, color: '#EC4899' },
                { label: 'Q4', value: 89, color: '#10B981' },
              ]}
              barHeight={48}
              gap={24}
              style={{ width: 800 }}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: LineChart ── */}
        <Sequence from={SCENE} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>02 / LineChart</div>
            <LineChart
              data={[
                { x: 0, y: 20 },
                { x: 1, y: 45 },
                { x: 2, y: 35 },
                { x: 3, y: 70 },
                { x: 4, y: 55 },
                { x: 5, y: 85 },
                { x: 6, y: 92 },
              ]}
              width={800}
              height={400}
              color="#3B82F6"
              animation="draw"
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 3: PieChart ── */}
        <Sequence from={SCENE * 2} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>03 / PieChart</div>
            <PieChart
              data={[
                { label: 'React', value: 45, color: '#61DAFB' },
                { label: 'Vue', value: 25, color: '#42B883' },
                { label: 'Angular', value: 20, color: '#DD0031' },
                { label: 'Svelte', value: 10, color: '#FF3E00' },
              ]}
              size={400}
              animation="expand"
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: Stats + Progress ── */}
        <Sequence from={SCENE * 3} durationInFrames={SCENE}>
          <AbsoluteFill
            style={{
              ...CENTER,
              flexDirection: 'column',
              gap: 48,
              padding: '0 200px',
            }}
          >
            <div style={LABEL}>04 / Stat + ProgressBar</div>

            <div style={{ display: 'flex', gap: 80 }}>
              <Stat value={2847} label="Downloads" valueColor="#3B82F6" />
              <Stat value={99.9} label="Uptime" suffix="%" decimals={1} valueColor="#10B981" />
              <Stat value={4.8} label="Rating" suffix="/5" decimals={1} valueColor="#F59E0B" />
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { label: 'Build Progress', progress: 0.85, color: '#3B82F6' },
                { label: 'Test Coverage', progress: 0.62, color: '#10B981' },
                { label: 'Bundle Size', progress: 0.41, color: '#F59E0B' },
              ].map(({ label, progress, color }) => (
                <div key={label}>
                  <div style={{ fontSize: 14, color: '#64748B', marginBottom: 8 }}>{label}</div>
                  <div style={{ height: 12, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 6, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progress * 100}%`, backgroundColor: color, borderRadius: 6 }} />
                  </div>
                </div>
              ))}
            </div>
            <ProgressBar progress={0.75} color="#3B82F6" height={4} />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Countdown ── */}
        <Sequence from={SCENE * 4} durationInFrames={SCENE}>
          <AbsoluteFill style={CENTER}>
            <div style={LABEL}>05 / Countdown</div>
            <Countdown
              from={10}
              style={{
                fontSize: 120,
                fontWeight: 700,
                color: '#EF4444',
              }}
            />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </MographProvider>
  );
};
