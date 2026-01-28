// ─── Static Text Components ───
export { Title } from './Title';
export type { TitleProps, TitleFit, TitleWeight } from './Title';

export { Headline } from './Headline';
export type { HeadlineProps } from './Headline';

export { Subhead } from './Subhead';
export type { SubheadProps } from './Subhead';

export { Body } from './Body';
export type { BodyProps, BodySize, BodyLeading } from './Body';

export { Caption } from './Caption';
export type { CaptionProps } from './Caption';

export { Kicker } from './Kicker';
export type { KickerProps } from './Kicker';

// ─── Animated Text Components ───
export { AnimatedText } from './AnimatedText';
export type { AnimatedTextProps, AnimatedTextAnimation } from './AnimatedText';

export { SplitText } from './SplitText';
export type { SplitTextProps, SplitBy, SplitAnimation } from './SplitText';

export { Counter } from './Counter';
export type { CounterProps, CounterFormat } from './Counter';

// ─── Base & Utility Components ───
export { TextBase } from './components/TextBase';
export type { TextBaseProps } from './components/TextBase';

export { Badge } from './components/Badge';
export type { BadgeProps } from './components/Badge';

// ─── Additional Animated Components ───
export { Typewriter } from './components/Typewriter';
export type { TypewriterProps } from './components/Typewriter';

export { TextReveal } from './components/TextReveal';
export type { TextRevealProps, RevealDirection } from './components/TextReveal';

export { CharacterSplit } from './components/CharacterSplit';
export type { CharacterSplitProps } from './components/CharacterSplit';

// ─── Font Loading ───
export { FontLoader, googleFontUrl, loadFont } from './components/FontLoader';
export type { FontLoaderProps, FontConfig } from './components/FontLoader';

// ─── Subtitles & Captions ───
export { Subtitle } from './components/Subtitle';
export type {
  SubtitleProps,
  SubtitleEntry,
  SubtitleStyle,
  SubtitlePosition,
  SubtitleAnimation,
} from './components/Subtitle';

export { WordHighlight } from './components/WordHighlight';
export type { WordHighlightProps } from './components/WordHighlight';

// ─── Auto-Fitting Text ───
export { FitText } from './components/FitText';
export type { FitTextProps } from './components/FitText';
