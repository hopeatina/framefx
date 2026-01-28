import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries } from '@remotion/transitions';
import {
  crossfade,
  wipe,
  push,
  iris,
  zoom,
  flip,
  blurTransition,
  glitch,
  morph,
  cube,
  smooth,
} from '@framefx/transitions';
import { MographProvider } from '@framefx/core';

/**
 * TransitionShowcase — Demonstrates all transition presentations from @framefx/transitions.
 */

interface SlideProps {
  label: string;
  color: string;
  sublabel: string;
  number: string;
}

const Slide: React.FC<SlideProps> = ({ label, color, sublabel, number }) => (
  <AbsoluteFill
    style={{
      backgroundColor: color,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 40,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'rgba(255, 255, 255, 0.5)',
      }}
    >
      {number}
    </div>
    <div
      style={{
        fontSize: 72,
        fontWeight: 700,
        color: '#FFFFFF',
        textShadow: '0 4px 12px rgba(0,0,0,0.3)',
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: 24,
        fontWeight: 400,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 16,
        letterSpacing: '0.05em',
      }}
    >
      {sublabel}
    </div>
  </AbsoluteFill>
);

const DURATION = 60;
const TRANSITION_FRAMES = 20;

export const TransitionShowcase: React.FC = () => {
  return (
    <MographProvider>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="01" label="Crossfade" color="#1E40AF" sublabel="Smooth opacity blend" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={crossfade()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="02" label="Wipe" color="#7C3AED" sublabel="Directional reveal" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'left' })}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="03" label="Push" color="#DB2777" sublabel="Slides both scenes" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={push({ direction: 'left' })}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="04" label="Iris" color="#059669" sublabel="Circular reveal" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={iris()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="05" label="Zoom" color="#D97706" sublabel="Scale transition" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoom()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="06" label="Flip" color="#0891B2" sublabel="3D card flip" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="07" label="Blur" color="#4F46E5" sublabel="Defocus transition" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blurTransition()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="08" label="Glitch" color="#DC2626" sublabel="Digital distortion" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={glitch()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="09" label="Morph" color="#7C3AED" sublabel="Shape morphing" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={morph()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide number="10" label="Cube" color="#0D9488" sublabel="3D cube rotation" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={cube()}
          timing={smooth({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide
            number=""
            label="All Transitions"
            color="#1E293B"
            sublabel="@framefx/transitions"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </MographProvider>
  );
};
