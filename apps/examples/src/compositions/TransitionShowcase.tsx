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
  timing,
} from '@framefx/transitions';
import { MographProvider } from '@framefx/core';

/**
 * TransitionShowcase — Demonstrates all transition presentations from @framefx/transitions.
 *
 * Uses Remotion's TransitionSeries to chain ten different scene transitions:
 * crossfade, wipe, push, iris, zoom, flip, blur, glitch, morph, and cube.
 *
 * Each slide has a distinct color and label so the transition effect is visible.
 */

interface SlideProps {
  label: string;
  color: string;
  sublabel: string;
}

const Slide: React.FC<SlideProps> = ({ label, color, sublabel }) => (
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
        fontSize: 28,
        fontWeight: 400,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 16,
      }}
    >
      {sublabel}
    </div>
  </AbsoluteFill>
);

const DURATION = 30; // frames per slide
const TRANSITION_FRAMES = 15;

export const TransitionShowcase: React.FC = () => {
  return (
    <MographProvider>
      <TransitionSeries>
        {/* Slide 1 -> Crossfade */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Crossfade" color="#1E40AF" sublabel="Smooth opacity blend" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={crossfade()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 2 -> Wipe */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Wipe" color="#7C3AED" sublabel="Directional reveal" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'left' })}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 3 -> Push */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Push" color="#DB2777" sublabel="Slides both scenes" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={push({ direction: 'from-left' })}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 4 -> Iris */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Iris" color="#059669" sublabel="Circular reveal" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={iris()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 5 -> Zoom */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Zoom" color="#D97706" sublabel="Scale transition" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoom()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 6 -> Flip */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Flip" color="#0891B2" sublabel="3D card flip" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 7 -> Blur */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Blur" color="#4F46E5" sublabel="Defocus transition" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={blurTransition()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 8 -> Glitch */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Glitch" color="#DC2626" sublabel="Digital distortion" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={glitch()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 9 -> Morph */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Morph" color="#7C3AED" sublabel="Shape morphing" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={morph()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Slide 10 -> Cube */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide label="Cube" color="#0D9488" sublabel="3D cube rotation" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={cube()}
          timing={timing('smooth', TRANSITION_FRAMES)}
        />

        {/* Final slide */}
        <TransitionSeries.Sequence durationInFrames={DURATION}>
          <Slide
            label="All Transitions"
            color="#1E293B"
            sublabel="@framefx/transitions"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </MographProvider>
  );
};
