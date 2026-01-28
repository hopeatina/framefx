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
 *
 * Showcases:
 * - BarChart: animated vertical bar chart
 * - LineChart: animated line graph with data points
 * - PieChart: animated pie / donut chart
 * - ProgressBar: horizontal progress indicator
 * - Stat: animated statistic with label
 * - Countdown: countdown timer display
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
        <Sequence from={0} durationInFrames={90}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>BarChart</div>
            <BarChart
              data={[
                { label: 'Q1', value: 42, color: '#3B82F6' },
                { label: 'Q2', value: 68, color: '#8B5CF6' },
                { label: 'Q3', value: 55, color: '#EC4899' },
                { label: 'Q4', value: 89, color: '#10B981' },
              ]}
              width={800}
              height={400}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 2: LineChart ── */}
        <Sequence from={90} durationInFrames={90}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>LineChart</div>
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
        <Sequence from={180} durationInFrames={90}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>PieChart</div>
            <PieChart
              data={[
                { label: 'React', value: 45, color: '#61DAFB' },
                { label: 'Vue', value: 25, color: '#42B883' },
                { label: 'Angular', value: 20, color: '#DD0031' },
                { label: 'Svelte', value: 10, color: '#FF3E00' },
              ]}
              width={400}
              height={400}
              animation="expand"
            />
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 4: ProgressBar + Stat ── */}
        <Sequence from={270} durationInFrames={90}>
          <AbsoluteFill
            style={{
              ...CENTER_STYLE,
              flexDirection: 'column',
              gap: 48,
              padding: '0 200px',
            }}
          >
            <div style={LABEL_STYLE}>ProgressBar + Stat</div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 80 }}>
              <Stat
                value={2847}
                label="Downloads"
                prefix=""
                style={{ color: '#3B82F6' }}
              />
              <Stat
                value={99.9}
                label="Uptime"
                suffix="%"
                style={{ color: '#10B981' }}
              />
              <Stat
                value={4.8}
                label="Rating"
                suffix="/5"
                style={{ color: '#F59E0B' }}
              />
            </div>

            {/* Progress bars */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
              <ProgressBar
                progress={0.85}
                label="Build Progress"
                color="#3B82F6"
                height={16}
              />
              <ProgressBar
                progress={0.62}
                label="Test Coverage"
                color="#10B981"
                height={16}
              />
              <ProgressBar
                progress={0.41}
                label="Bundle Size"
                color="#F59E0B"
                height={16}
              />
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* ── Scene 5: Countdown ── */}
        <Sequence from={360} durationInFrames={90}>
          <AbsoluteFill style={CENTER_STYLE}>
            <div style={LABEL_STYLE}>Countdown</div>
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
