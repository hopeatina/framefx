import type { MotionTokens, StaggerPattern } from './types';

// --- Stagger pattern implementations ---

const linearStagger: StaggerPattern = {
  fn: (index: number) => index,
};

const easeOutStagger: StaggerPattern = {
  fn: (index: number, total: number) => {
    const t = index / Math.max(total - 1, 1);
    return Math.round(t * t * (total - 1));
  },
};

const easeInStagger: StaggerPattern = {
  fn: (index: number, total: number) => {
    const t = index / Math.max(total - 1, 1);
    return Math.round((1 - (1 - t) * (1 - t)) * (total - 1));
  },
};

const centerStagger: StaggerPattern = {
  fn: (index: number, total: number) => {
    const center = (total - 1) / 2;
    return Math.round(Math.abs(index - center));
  },
};

const edgesStagger: StaggerPattern = {
  fn: (index: number, total: number) => {
    const center = (total - 1) / 2;
    return Math.round(center - Math.abs(index - center));
  },
};

const randomStagger: StaggerPattern = {
  fn: (index: number, total: number) => {
    // Deterministic "random" using sin
    return Math.round(Math.abs(Math.sin(index * 9301 + 49297) % 1) * (total - 1));
  },
};

/**
 * Default motion tokens.
 * All duration/stagger values authored at 30fps base.
 */
export const defaultTokens: MotionTokens = {
  // ═══ TIMING ═══
  duration: {
    instant: 3,
    fast: 8,
    normal: 15,
    slow: 30,
    slower: 45,
    slowest: 60,
    enter: 15,
    exit: 10,
    emphasis: 20,
    shift: 12,
    morph: 24,
  },

  // ═══ EASING ═══
  ease: {
    linear: [0, 0, 1, 1],
    easeIn: [0.42, 0, 1, 1],
    easeOut: [0, 0, 0.58, 1],
    easeInOut: [0.42, 0, 0.58, 1],
    sharp: [0.4, 0, 0.2, 1],
    smooth: [0.4, 0, 0.2, 1],
    snappy: [0.16, 1, 0.3, 1],
    playful: [0.34, 1.56, 0.64, 1],
    dramatic: [0.7, 0, 0.3, 1],
    enter: [0, 0, 0.2, 1],
    exit: [0.4, 0, 1, 1],
    emphasis: [0.4, 0, 0.2, 1],
    brand: [0.2, 0.8, 0.2, 1],
  },

  // ═══ SPRINGS ═══
  spring: {
    gentle: { stiffness: 120, damping: 14, mass: 1 },
    snappy: { stiffness: 250, damping: 18, mass: 0.8 },
    bouncy: { stiffness: 300, damping: 10, mass: 1 },
    stiff: { stiffness: 400, damping: 30, mass: 1 },
    wobbly: { stiffness: 180, damping: 8, mass: 1.2 },
    pop: { stiffness: 380, damping: 15, mass: 0.6 },
    settle: { stiffness: 160, damping: 20, mass: 1 },
  },

  // ═══ STAGGER ═══
  stagger: {
    tight: 2,
    normal: 4,
    relaxed: 8,
    dramatic: 12,
    pattern: {
      linear: linearStagger,
      easeOut: easeOutStagger,
      easeIn: easeInStagger,
      center: centerStagger,
      edges: edgesStagger,
      random: randomStagger,
    },
  },

  // ═══ DISTANCE ═══
  distance: {
    xs: 8,
    sm: 16,
    md: 32,
    lg: 64,
    xl: 128,
    quarter: '25%',
    half: '50%',
    full: '100%',
    overflow: '120%',
  },

  // ═══ SCALE ═══
  scale: {
    subtle: 0.95,
    small: 0.85,
    medium: 0.7,
    large: 0.5,
    zero: 0,
    pop: 1.05,
    grow: 1.2,
  },

  // ═══ ROTATION ═══
  rotate: {
    subtle: 3,
    small: 10,
    medium: 45,
    quarter: 90,
    half: 180,
    full: 360,
  },

  // ═══ FX ═══
  fx: {
    blur: {
      subtle: 2,
      soft: 8,
      medium: 16,
      heavy: 32,
    },
    grain: {
      subtle: 0.02,
      film: 0.05,
      gritty: 0.1,
      heavy: 0.2,
    },
    glow: {
      subtle: 4,
      soft: 8,
      bright: 16,
      intense: 32,
    },
  },

  // ═══ CAMERA ═══
  camera: {
    parallax: {
      subtle: 0.02,
      medium: 0.05,
      strong: 0.1,
    },
    shake: {
      subtle: 2,
      medium: 5,
      intense: 10,
    },
    zoom: {
      subtle: 1.02,
      medium: 1.1,
      dramatic: 1.3,
    },
  },
};

/** Base FPS for token authoring */
export const BASE_FPS = 30;
