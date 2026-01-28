/** Cubic bezier curve as [x1, y1, x2, y2] */
export type CubicBezier = [number, number, number, number];

/** Spring physics configuration */
export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
}

/** Stagger pattern function: (index, total) => delay in frames */
export type StaggerFn = (index: number, total: number) => number;

/** Stagger pattern configuration */
export interface StaggerPattern {
  fn: StaggerFn;
}

/** Duration token keys */
export type DurationToken =
  | 'instant'
  | 'fast'
  | 'normal'
  | 'slow'
  | 'slower'
  | 'slowest'
  | 'enter'
  | 'exit'
  | 'emphasis'
  | 'shift'
  | 'morph';

/** Ease token keys */
export type EaseToken =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'sharp'
  | 'smooth'
  | 'snappy'
  | 'playful'
  | 'dramatic'
  | 'enter'
  | 'exit'
  | 'emphasis'
  | 'brand';

/** Spring token keys */
export type SpringToken =
  | 'gentle'
  | 'snappy'
  | 'bouncy'
  | 'stiff'
  | 'wobbly'
  | 'pop'
  | 'settle';

/** Stagger token keys */
export type StaggerToken = 'tight' | 'normal' | 'relaxed' | 'dramatic';

/** Distance token keys */
export type DistanceToken =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | 'quarter'
  | 'half'
  | 'full'
  | 'overflow';

/** Scale token keys */
export type ScaleToken =
  | 'subtle'
  | 'small'
  | 'medium'
  | 'large'
  | 'zero'
  | 'pop'
  | 'grow';

/** Rotation token keys */
export type RotateToken =
  | 'subtle'
  | 'small'
  | 'medium'
  | 'quarter'
  | 'half'
  | 'full';

/** Blur token keys */
export type BlurToken = 'subtle' | 'soft' | 'medium' | 'heavy';

/** Complete motion token set */
export interface MotionTokens {
  duration: Record<DurationToken, number>;

  ease: Record<EaseToken, CubicBezier>;

  spring: Record<SpringToken, SpringConfig>;

  stagger: {
    tight: number;
    normal: number;
    relaxed: number;
    dramatic: number;
    pattern: {
      linear: StaggerPattern;
      easeOut: StaggerPattern;
      easeIn: StaggerPattern;
      center: StaggerPattern;
      edges: StaggerPattern;
      random: StaggerPattern;
    };
  };

  distance: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    quarter: string;
    half: string;
    full: string;
    overflow: string;
  };

  scale: Record<ScaleToken, number>;

  rotate: Record<RotateToken, number>;

  fx: {
    blur: Record<BlurToken, number>;
    grain: {
      subtle: number;
      film: number;
      gritty: number;
      heavy: number;
    };
    glow: {
      subtle: number;
      soft: number;
      bright: number;
      intense: number;
    };
  };

  camera: {
    parallax: {
      subtle: number;
      medium: number;
      strong: number;
    };
    shake: {
      subtle: number;
      medium: number;
      intense: number;
    };
    zoom: {
      subtle: number;
      medium: number;
      dramatic: number;
    };
  };
}

/** Shorthand enter animation presets */
export type EnterPreset =
  | 'fade'
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right'
  | 'scale'
  | 'scale-fade'
  | 'blur'
  | 'blur-fade';

/** Motion options shared across utilities */
export interface MotionOptions {
  duration?: DurationToken | number;
  delay?: DurationToken | number;
  ease?: EaseToken | CubicBezier;
  spring?: SpringToken | SpringConfig;
  from?: number;
  to?: number;
  distance?: DistanceToken | number | string;
}

/** Configuration for defineConfig */
export interface FrameFXConfig {
  extends?: string;
  baseFps?: number;
  tokens?: DeepPartial<MotionTokens>;
  studio?: {
    expose?: Array<keyof MotionTokens>;
  };
}

/** Deep partial utility type */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
