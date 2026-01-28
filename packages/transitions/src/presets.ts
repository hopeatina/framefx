export interface TransitionTiming {
  durationInFrames: number;
}

export const timingPresets = {
  cut: { durationInFrames: 1 },
  fast: { durationInFrames: 8 },
  normal: { durationInFrames: 15 },
  slow: { durationInFrames: 30 },
  cinematic: { durationInFrames: 45 },
} as const satisfies Record<string, TransitionTiming>;

export type TimingPreset = keyof typeof timingPresets;

export const timing = {
  smooth: (durationInFrames?: number) => ({ type: 'in-out' as const, durationInFrames: durationInFrames ?? 15 }),
  snappy: (durationInFrames?: number) => ({ type: 'in-out' as const, durationInFrames: durationInFrames ?? 8 }),
  dramatic: (durationInFrames?: number) => ({ type: 'in-out' as const, durationInFrames: durationInFrames ?? 30 }),
  cut: () => ({ type: 'in-out' as const, durationInFrames: 1 }),
};
