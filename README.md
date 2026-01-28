# FrameFX

**The Motion Design System for Remotion**

FrameFX is a token-driven motion design system built for [Remotion](https://www.remotion.dev/). It provides a complete toolkit for building animated video compositions — from low-level animation hooks to production-ready recipe components — all unified by a shared design token system.

```tsx
import { MographProvider, FadeIn, SlideUp, motion } from '@framefx/core';
import { Title, Body, Subtitle } from '@framefx/text';
import { LowerThird } from '@framefx/recipes';

export const MyComposition: React.FC = () => (
  <MographProvider>
    <FadeIn>
      <Title>Hello, FrameFX</Title>
    </FadeIn>
    <SlideUp delay="fast">
      <Body>Token-driven motion for Remotion</Body>
    </SlideUp>
    <Subtitle text="Welcome to the future of motion" startFrame={0} endFrame={90} />
    <LowerThird name="Jane Doe" title="Creative Director" />
  </MographProvider>
);
```

## Features

- **Design Token System** — Duration, easing, spring, stagger, distance, scale, rotation, and blur tokens authored at 30fps and automatically converted to your composition's FPS
- **Motion Composition API** — Chainable `MotionBuilder`, sequential/parallel/stagger combinators, and preset motions (pop, spin, mask, wipe)
- **Declarative Animation Components** — `<Motion>`, `<FadeIn>`, `<SlideUp>`, `<ScaleIn>`, `<BlurIn>` and more
- **Animation Hooks** — `useFade`, `useSlide`, `useScale`, `useRotate`, `useBlur`, `useAnimation`, plus composition hooks (`useSequence`, `useParallel`, `useStaggeredAnimation`, `useComposedMotion`)
- **Layout Primitives** — Flexbox stacks, grids, safe areas, aspect ratios, responsive layouts, letterboxing, and multi-column grids
- **Typography** — Semantic text components with animated variants (typewriter, split text, counters), font loading, subtitles, karaoke highlighting, and auto-fitting text
- **Scene Transitions** — Crossfade, slide, push, wipe, iris, zoom, blur, flip, glitch, morph, cube, and timing factory presets for `@remotion/transitions`
- **Visual Effects** — Noise, gradient, glow, vignette, chromatic aberration, glitch, scanlines, motion blur, SVG patterns, video/image backgrounds, and token-aware effect components
- **SVG Vectors** — Shape primitives with path reveal and icon reveal animations
- **Recipe Components** — Production-ready lower thirds, title cards, charts, countdowns, testimonials, and more
- **Studio Integration** — Zod schemas for Remotion Studio props panels, visual control schemas, token controls hook, config export utilities, built-in presets, and component-level controls

## Packages

| Package | Description |
|---------|-------------|
| [`@framefx/core`](#framefxcore) | Design tokens, animation hooks, motion components, and motion composition API |
| [`@framefx/layout`](#framefxlayout) | Layout primitives — stacks, grids, containers, safe areas, responsive layouts |
| [`@framefx/text`](#framefxtext) | Typography components with animated variants, font loading, and subtitles |
| [`@framefx/transitions`](#framefxtransitions) | Scene transition presentations for `@remotion/transitions` |
| [`@framefx/fx`](#framefxfx) | Visual effects — noise, glow, glitch, vignette, patterns, backgrounds, token-aware effects |
| [`@framefx/vectors`](#framefxvectors) | SVG shapes with path drawing animations |
| [`@framefx/recipes`](#framefxrecipes) | Production-ready compositions and data visualizations |
| [`@framefx/studio`](#framefxstudio) | Remotion Studio schemas, controls, presets, and export config |

## Installation

```bash
# Install the packages you need
pnpm add @framefx/core @framefx/layout @framefx/text @framefx/recipes

# Peer dependencies
pnpm add react remotion
```

All packages have `react` and `remotion` as peer dependencies. `@framefx/transitions` also requires `@remotion/transitions`. `@framefx/studio` requires `zod`.

## Quick Start

### 1. Wrap your composition with `MographProvider`

```tsx
import { MographProvider } from '@framefx/core';

export const Root: React.FC = () => (
  <Composition
    id="MyVideo"
    component={MyVideo}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
  />
);

const MyVideo: React.FC = () => (
  <MographProvider>
    {/* All FrameFX components inherit tokens from here */}
  </MographProvider>
);
```

The provider is optional — components fall back to defaults when no provider exists. But using it enables FPS-aware token conversion and custom token overrides.

### 2. Use animation components

```tsx
import { Motion, FadeIn, SlideUp } from '@framefx/core';

// Preset-based
<FadeIn duration="normal">
  <h1>Fades in over 15 frames</h1>
</FadeIn>

// Combinable presets via Motion
<Motion enter="fade-up" duration="slow" ease="smooth">
  <p>Fades up with smooth easing</p>
</Motion>

// Staggered children
<Motion enter="fade-up" stagger="normal">
  <div>First (0f delay)</div>
  <div>Second (4f delay)</div>
  <div>Third (8f delay)</div>
</Motion>
```

### 3. Use hooks for custom animations

```tsx
import { useFade, useSlide, useAnimation } from '@framefx/core';

const MyComponent: React.FC = () => {
  const opacity = useFade({ duration: 'normal', ease: 'smooth' });
  const translateY = useSlide({ direction: 'up', distance: 'md' });

  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)` }}>
      Custom animated content
    </div>
  );
};
```

### 4. Compose complex motions

```tsx
import { motion } from '@framefx/core';

// Chainable builder
const entrance = motion().fadeIn().slideUp().build();

// Sequential chain
const sequence = motion.sequence([
  { type: 'fade', direction: 'in', duration: 'fast' },
  { type: 'slide', direction: 'up', distance: 'md' },
]);

// Parallel animations
const together = motion.parallel([
  { type: 'fade', direction: 'in' },
  { type: 'scale', from: 0.8, to: 1 },
]);

// Stagger a descriptor across elements
const staggered = motion.stagger(
  { type: 'fade', direction: 'in' },
  5,
  { offset: 'normal' },
);
```

---

## @framefx/core

The foundation package. Provides design tokens, animation hooks, declarative motion components, and the motion composition API.

### Design Tokens

All frame-count values are authored at 30fps and automatically scaled to your composition's FPS.

**Duration tokens:**
`instant` (3f) | `fast` (8f) | `normal` (15f) | `slow` (30f) | `slower` (45f) | `slowest` (60f) | `enter` (15f) | `exit` (10f) | `emphasis` (20f) | `shift` (12f) | `morph` (24f)

**Easing tokens:**
`linear` | `easeIn` | `easeOut` | `easeInOut` | `sharp` | `smooth` | `snappy` | `playful` | `dramatic` | `enter` | `exit` | `emphasis` | `brand`

**Spring presets:**
`gentle` | `snappy` | `bouncy` | `stiff` | `wobbly` | `pop` | `settle`

**Stagger tokens:**
`tight` (2f) | `normal` (4f) | `relaxed` (8f) | `dramatic` (12f)

**Distance tokens:**
`xs` (8px) | `sm` (16px) | `md` (32px) | `lg` (64px) | `xl` (128px) | `quarter` (25%) | `half` (50%) | `full` (100%) | `overflow` (120%)

**Scale tokens:**
`subtle` (0.95) | `small` (0.85) | `medium` (0.7) | `large` (0.5) | `zero` (0) | `pop` (1.05) | `grow` (1.2)

**Rotation tokens:**
`subtle` (3deg) | `small` (10deg) | `medium` (45deg) | `quarter` (90deg) | `half` (180deg) | `full` (360deg)

**Blur tokens:**
`subtle` (2px) | `soft` (8px) | `medium` (16px) | `heavy` (32px)

### Custom Tokens

Override any token via the provider:

```tsx
<MographProvider tokens={{
  duration: { normal: 20 },
  ease: { brand: [0.2, 0.8, 0.2, 1] },
}}>
  {children}
</MographProvider>
```

### Components

| Component | Description |
|-----------|-------------|
| `<Motion>` | Universal motion wrapper with enter/exit presets and stagger |
| `<FadeIn>` / `<FadeOut>` | Opacity animation |
| `<SlideUp>` / `<SlideDown>` / `<SlideLeft>` / `<SlideRight>` | Directional slides |
| `<ScaleIn>` / `<ScaleOut>` | Scale animation |
| `<BlurIn>` | Blur-to-clear reveal |

### Hooks

| Hook | Returns | Description |
|------|---------|-------------|
| `useFade(opts)` | `number` (opacity) | Fade animation value |
| `useSlide(opts)` | `number` (px/%) | Slide offset value |
| `useScale(opts)` | `number` (scale) | Scale factor value |
| `useRotate(opts)` | `number` (deg) | Rotation value |
| `useBlur(opts)` | `number` (px) | Blur radius value |
| `useAnimation(opts)` | `AnimationResult` | Combined animation state |
| `useTokens()` | `MotionTokens` | Access resolved tokens |
| `useSequence(descriptors, opts)` | `AnimationResult` | Sequential animation chain |
| `useParallel(descriptors)` | `AnimationResult` | Simultaneous animations |
| `useStaggeredAnimation(descriptor, count, opts)` | `AnimationResult[]` | Stagger a descriptor N times |
| `useComposedMotion(descriptors)` | `AnimationResult` | Composed motion from multiple descriptors |

### Motion Composition API

The `MotionBuilder` class provides a chainable builder pattern for constructing complex motion descriptors.

```tsx
import { motion, getDescriptorDuration, flattenDescriptors } from '@framefx/core';

// Chainable builder
const entrance = motion()
  .fadeIn({ duration: 'normal' })
  .slideUp({ distance: 'md' })
  .build();

// Sequential: animations play one after another
const intro = motion.sequence([
  { type: 'fade', direction: 'in', duration: 'fast' },
  { type: 'slide', direction: 'up', distance: 'md', duration: 'normal' },
], { overlap: 5 }); // optional overlap in frames

// Parallel: animations play simultaneously
const combined = motion.parallel([
  { type: 'fade', direction: 'in' },
  { type: 'scale', from: 0.5, to: 1 },
]);

// Stagger: repeat a descriptor N times with offset
const cascade = motion.stagger(
  { type: 'fade', direction: 'in', duration: 'fast' },
  6,
  { offset: 'relaxed' },
);
```

#### Preset Motions

| Preset | Description |
|--------|-------------|
| `motion.pop(opts)` | Scale pop effect — quick scale overshoot and settle |
| `motion.spin(opts)` | Rotation spin animation |
| `motion.mask(opts)` | Clip-path mask reveal (circle, rectangle, diamond, or inset shapes) |
| `motion.wipe(opts)` | Directional wipe (left, right, up, down) |

```tsx
// Pop entrance
const pop = motion.pop({ scale: 'pop', duration: 'fast' });

// Spin with full rotation
const spin = motion.spin({ rotation: 'full', duration: 'slow' });

// Circle mask reveal
const reveal = motion.mask({ shape: 'circle', duration: 'normal' });

// Left-to-right wipe
const wipe = motion.wipe({ direction: 'right', duration: 'slow' });
```

#### Utility Functions

| Function | Description |
|----------|-------------|
| `getDescriptorDuration(descriptor, tokens)` | Calculate the total frame duration of a descriptor (including nested sequences/parallels) |
| `flattenDescriptors(descriptors)` | Flatten nested sequence/parallel descriptors into a flat array |

---

## @framefx/layout

Layout primitives designed for video composition.

### Components

| Component | Description |
|-----------|-------------|
| `<Stack>` | Flexbox container with token-based gap |
| `<VStack>` | Vertical stack (shorthand) |
| `<HStack>` | Horizontal stack (shorthand) |
| `<Grid>` | CSS Grid layout |
| `<Columns>` | CSS Grid multi-column layout with configurable column count and gap |
| `<Container>` | Padded content wrapper |
| `<SafeArea>` | Respects broadcast-safe insets with optional `showGuides` and `guideColor` props |
| `<Aspect>` / `<AspectRatio>` | Maintains aspect ratio |
| `<Positioned>` | Absolute positioning helper |
| `<Center>` | Centers content horizontally and vertically |
| `<Overlay>` | Stacks children as absolute layers |
| `<Split>` | Side-by-side split screen |
| `<ResponsiveLayout>` | Slot-based component — provide landscape, portrait, and square variants |
| `<Letterbox>` | Letterbox/pillarbox wrapper with configurable bar color and size |

### Aspect Ratio Utilities

```tsx
import {
  aspectPresets,
  getAspectDimensions,
  detectAspectPreset,
  isPortrait,
  isLandscape,
  isSquare,
} from '@framefx/layout';

// Preset dimensions for common aspect ratios
// Available presets: '16:9', '9:16', '1:1', '4:3', '4:5', '21:9'
const dims = getAspectDimensions('16:9', 1920); // { width: 1920, height: 1080 }

// Detect aspect ratio from dimensions
const preset = detectAspectPreset(1080, 1920); // '9:16'

// Orientation helpers
isPortrait(1080, 1920);  // true
isLandscape(1920, 1080); // true
isSquare(1080, 1080);    // true
```

### Responsive Layout

```tsx
import { ResponsiveLayout } from '@framefx/layout';

<ResponsiveLayout
  landscape={<HStack>...</HStack>}
  portrait={<VStack>...</VStack>}
  square={<Grid>...</Grid>}
/>
```

### SafeArea Guides

```tsx
import { SafeArea } from '@framefx/layout';

// Show visual safe area guides during development
<SafeArea showGuides guideColor="rgba(255, 0, 0, 0.3)">
  <VStack gap={24} align="center">
    <Title>Centered Title</Title>
    <Body>Content below</Body>
  </VStack>
</SafeArea>
```

---

## @framefx/text

Typography components with built-in animation support.

### Static Text

| Component | Purpose |
|-----------|---------|
| `<Title>` | Large display text with auto-fitting |
| `<Headline>` | Section headings |
| `<Subhead>` | Subheadings |
| `<Body>` | Paragraph text with size/leading options |
| `<Caption>` | Small annotation text |
| `<Kicker>` | Label/tag text |
| `<Badge>` | Badge/chip component |

### Animated Text

| Component | Description |
|-----------|-------------|
| `<AnimatedText>` | Character-by-character entrance animation |
| `<SplitText>` | Word or line split animations (fade, slide, scale) |
| `<Counter>` | Animated number counter with formatting |
| `<Typewriter>` | Typing effect with cursor |
| `<TextReveal>` | Clip-mask text reveal |
| `<CharacterSplit>` | Per-character stagger animation |
| `<Subtitle>` | Timed subtitles with style variants (standard, karaoke, pop) and animations (fade, slide, pop) |
| `<WordHighlight>` | Karaoke-style word-by-word highlighting |
| `<FitText>` | Auto-fitting text via binary search sizing |

### Font Loading

```tsx
import { FontLoader, googleFontUrl, loadFont } from '@framefx/text';

// Declarative font loading via component
<FontLoader family="Inter" weights={[400, 600, 700]} />

// Load a Google Font
<FontLoader src={googleFontUrl('Roboto Mono', [400, 700])} />

// Custom font with @font-face
<FontLoader
  family="MyCustomFont"
  src="/fonts/MyCustomFont.woff2"
  format="woff2"
/>

// Programmatic font loading
await loadFont({
  family: 'Inter',
  weights: [400, 700],
  source: 'google',
});
```

### Subtitles

```tsx
import { Subtitle, WordHighlight } from '@framefx/text';

// Standard subtitle
<Subtitle
  text="Welcome to the presentation"
  startFrame={0}
  endFrame={90}
  style="standard"
  animation="fade"
/>

// Karaoke-style subtitle
<Subtitle
  text="Follow along word by word"
  startFrame={0}
  endFrame={120}
  style="karaoke"
/>

// Pop-style subtitle
<Subtitle
  text="Big impact text"
  startFrame={0}
  endFrame={60}
  style="pop"
  animation="pop"
/>

// Word-by-word highlighting
<WordHighlight
  words={['Build', 'something', 'amazing']}
  activeIndex={1}
  activeColor="#0088ff"
/>
```

### Auto-Fitting Text

```tsx
import { FitText } from '@framefx/text';

// Automatically sizes text to fit its container
<FitText maxWidth={800} maxHeight={200}>
  This text will scale to fit within the given bounds
</FitText>
```

```tsx
import { Title, Counter, Typewriter } from '@framefx/text';

<Title>Revenue Growth</Title>
<Counter from={0} to={1250000} format="currency" duration="slow" />
<Typewriter text="Building the future..." speed={2} />
```

---

## @framefx/transitions

Scene transition presentations compatible with [`@remotion/transitions`](https://www.remotion.dev/docs/transitions/).

### Transitions

| Transition | Description |
|------------|-------------|
| `crossfade()` | Simple opacity crossfade |
| `slideTransition({ direction })` | Slide in/out (left, right, up, down) |
| `push({ direction })` | Push transition with parallax |
| `wipe({ direction })` | Directional wipe via clip-path |
| `iris({ shape })` | Circle or diamond iris reveal |
| `zoom({ mode })` | Zoom in or out |
| `blurTransition({ maxBlur })` | Blur dissolve |
| `flip({ axis })` | 3D flip on X or Y axis |
| `glitch()` | Glitch transition with horizontal slices and color channel separation |
| `morph()` | Shape morphing transition (circle, rectangle, diamond clip-path) |
| `cube()` | 3D cube rotation transition with perspective |

### Timing Factory

The `timing` factory provides preset timing configurations for transitions.

| Preset | Description |
|--------|-------------|
| `timing.smooth()` | Smooth, gentle timing curve |
| `timing.snappy()` | Quick and responsive timing |
| `timing.dramatic()` | Slow, dramatic timing with emphasis |
| `timing.cut()` | Near-instant cut transition |

```tsx
import { TransitionSeries } from '@remotion/transitions';
import { wipe, glitch, cube, morph, timing } from '@framefx/transitions';

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneA />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={wipe({ direction: 'left' })}
    timing={timing.smooth()}
  />
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneB />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={glitch()}
    timing={timing.snappy()}
  />
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneC />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={cube()}
    timing={timing.dramatic()}
  />
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneD />
  </TransitionSeries.Sequence>
</TransitionSeries>

// Shape morph transition
<TransitionSeries.Transition
  presentation={morph({ shape: 'diamond' })}
  timing={timing.smooth()}
/>
```

---

## @framefx/fx

Visual effects components.

### Core Effects

| Effect | Description |
|--------|-------------|
| `<Noise>` | Film grain / noise overlay |
| `<Gradient>` | Gradient color overlay |
| `<Glow>` | Glow/bloom effect |
| `<Vignette>` | Darkened edges vignette |
| `<ChromaticAberration>` | RGB channel split |
| `<ColorOverlay>` | Solid color overlay with blend modes |
| `<Scanlines>` | CRT scanline effect |
| `<Blur>` | Gaussian blur |
| `<Glitch>` | Glitch distortion effect |
| `<MotionBlur>` | Directional motion blur |
| `<Pattern>` | SVG pattern overlay (dots, lines, grid, crosshatch) with animated drift |
| `<Background>` | Video/image background with fit modes (cover, contain, fill) and effects (blur, darken, lighten) |

### Token-Aware Effects

These effect components read values from the `MographProvider` token context, enabling consistent theming across your composition.

| Component | Description |
|-----------|-------------|
| `<TokenGlow>` | Glow effect driven by token values |
| `<TokenVignette>` | Vignette driven by token values |
| `<TokenGradient>` | Gradient driven by token values |
| `<TokenBlur>` | Blur driven by token values |
| `<TokenGlitch>` | Glitch driven by token values |

```tsx
import { Noise, Vignette, Glow, Pattern, Background } from '@framefx/fx';
import { TokenGlow, TokenVignette } from '@framefx/fx';

<AbsoluteFill>
  {/* Video/image background with fit mode and effects */}
  <Background src="/bg-video.mp4" fit="cover" blur={2} darken={0.3} />

  <YourContent />

  {/* SVG pattern overlay */}
  <Pattern type="dots" spacing={20} opacity={0.1} drift animated />

  <Vignette intensity={0.4} />
  <Noise opacity={0.05} animated />
  <Glow color="#00ff88" radius={16} />

  {/* Token-aware effects use values from MographProvider */}
  <TokenGlow />
  <TokenVignette />
</AbsoluteFill>
```

---

## @framefx/vectors

SVG shape primitives with drawing animations.

| Component | Description |
|-----------|-------------|
| `<Arrow>` | Arrow with customizable head |
| `<Circle>` | Circle / ellipse |
| `<Line>` | Straight line |
| `<Rect>` | Rectangle with optional rounded corners |
| `<Triangle>` | Triangle |
| `<Polygon>` | Polygon with N sides |
| `<Star>` | Star with configurable points |
| `<Path>` | Custom SVG path |
| `<PathReveal>` | Animated path drawing via stroke-dasharray |
| `<IconReveal>` | Icon reveal with draw-on animation |

```tsx
import { Circle, PathReveal, Star } from '@framefx/vectors';

<PathReveal d="M 10 80 C 40 10, 65 10, 95 80" duration={30} strokeWidth={3} />
<Star points={5} outerRadius={50} fill="#FFD700" />
<Circle cx={100} cy={100} r={40} stroke="#0088ff" />
```

---

## @framefx/recipes

Production-ready compositions and data visualization components.

| Recipe | Description |
|--------|-------------|
| `<LowerThird>` | Broadcast-style lower third with name/title |
| `<TitleCard>` | Full-screen title card with subtitle |
| `<ListReveal>` | Animated bullet list |
| `<Quote>` | Styled quotation with attribution |
| `<QuoteCard>` | Quote card layout |
| `<Stat>` | Animated statistic display |
| `<CTA>` | Call-to-action overlay |
| `<LogoReveal>` | Logo entrance animation |
| `<Testimonial>` | Testimonial card with avatar |
| `<BarChart>` | Animated bar chart |
| `<LineChart>` | Animated line chart with data points |
| `<PieChart>` | Animated pie/donut chart |
| `<ProgressBar>` | Animated progress bar |
| `<Countdown>` | Countdown timer |
| `<EndCard>` | Video end card / outro |
| `<SplitScreen>` | Two-panel split screen |

```tsx
import { LowerThird, BarChart, Countdown } from '@framefx/recipes';

<LowerThird
  name="Alex Rivera"
  title="Senior Engineer"
  variant="modern"
  color="#0088ff"
/>

<BarChart
  data={[
    { label: 'Q1', value: 42, color: '#0088ff' },
    { label: 'Q2', value: 68, color: '#00cc88' },
    { label: 'Q3', value: 55, color: '#ff6644' },
  ]}
  animation="cascade"
/>

<Countdown from={10} />
```

---

## @framefx/studio

Integration with [Remotion Studio](https://www.remotion.dev/docs/studio) for visual editing.

### Zod Schemas

Provides schemas for all token types, animations, effects, themes, and compositions — enabling type-safe Studio prop panels.

```tsx
import { lowerThirdSchema, defaultsFromSchema, validateProps } from '@framefx/studio';

// Generate default prop values from schema
const defaults = defaultsFromSchema(lowerThirdSchema);

// Validate incoming props
const result = validateProps(lowerThirdSchema, inputProps);
```

### Available Schema Categories

- **Token schemas** — `durationSchema`, `easeSchema`, `springPresetSchema`, `distanceSchema`, `scaleSchema`, `rotateSchema`, `blurSchema`
- **Animation schemas** — `fadeAnimationSchema`, `slideAnimationSchema`, `scaleAnimationSchema`, `rotateAnimationSchema`, `blurAnimationSchema`, `animationSchema`
- **Effect schemas** — `noiseEffectSchema`, `gradientEffectSchema`, `vignetteEffectSchema`, `glowEffectSchema`, `colorOverlayEffectSchema`
- **Theme schemas** — `colorSchema`, `fontSchema`, `paletteSchema`, `typographySchema`, `themeSchema`
- **Composition schemas** — `resolutionSchema`, `fpsSchema`, `compositionSchema`, `projectSchema`
- **Component schemas** — `fadePropsSchema`, `slidePropsSchema`, `lowerThirdSchema`, `titleCardSchema`

### Visual Control Schemas

Control schemas for Remotion Studio's visual prop panels.

| Schema | Description |
|--------|-------------|
| `durationControlSchema` | Duration knob control |
| `easingControlSchema` | Easing curve picker |
| `springControlSchema` | Spring physics controls |
| `staggerControlSchema` | Stagger timing control |
| `tokenControlSchema` | Full token configuration control |

#### Component-Level Controls

| Schema | Description |
|--------|-------------|
| `fadeControlSchema` | Fade animation controls |
| `slideControlSchema` | Slide animation controls |
| `lowerThirdControlSchema` | Lower third component controls |
| `titleCardControlSchema` | Title card component controls |

### Token Controls Hook

```tsx
import { useTokenControls } from '@framefx/studio';

const MyVideo: React.FC<{ duration: string; easing: string }> = (props) => {
  // Converts Studio input props to partial MotionTokens
  const tokens = useTokenControls(props);

  return (
    <MographProvider tokens={tokens}>
      {/* Tokens driven by Studio UI controls */}
    </MographProvider>
  );
};
```

### Config Export

```tsx
import {
  exportTokenConfig,
  serializeTokens,
  exportTokensAsJSON,
} from '@framefx/studio';

// Export the current token configuration as a JS object
const config = exportTokenConfig(tokens);

// Serialize tokens to a portable string format
const serialized = serializeTokens(tokens);

// Export tokens as a JSON file
const json = exportTokensAsJSON(tokens);
```

### Built-in Presets

Five built-in presets provide curated token configurations for common use cases.

```tsx
import { getPreset } from '@framefx/studio';

const tokens = getPreset('cinematic');
// Available presets: 'default', 'cinematic', 'broadcast', 'playful', 'minimal'

<MographProvider tokens={tokens}>
  {/* Cinematic timing and easing applied globally */}
</MographProvider>
```

| Preset | Description |
|--------|-------------|
| `default` | Balanced defaults suitable for most content |
| `cinematic` | Slow, dramatic timing with smooth easing |
| `broadcast` | Snappy, broadcast-standard motion |
| `playful` | Bouncy springs and energetic timing |
| `minimal` | Subtle, understated motion |

### Studio Token Overrides

```tsx
import { useStudioTokens } from '@framefx/studio';

const MyVideo: React.FC = () => {
  const studioTokens = useStudioTokens();

  return (
    <MographProvider tokens={studioTokens}>
      {/* Tokens can be tweaked from the Studio UI */}
    </MographProvider>
  );
};
```

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      @framefx/studio                     │
│    Zod schemas · Visual controls · Presets · Export      │
├──────────┬──────────┬──────────┬────────────────────────┤
│ recipes  │   text   │  layout  │      transitions       │
│ Lower3rd │  Title   │  Stack   │      crossfade         │
│ Charts   │  Counter │  Grid    │      wipe / iris       │
│ Cards    │  Split   │  SafeArea│      push / flip       │
│          │  Subtitle│  Columns │      glitch / morph    │
│          │  FitText │  Respond.│      cube · timing     │
│          │  FontLoad│  Letterb.│                        │
├──────────┴──────────┴──────────┴────────────────────────┤
│              @framefx/fx          @framefx/vectors      │
│          Noise · Glow · Glitch     Arrow · Path         │
│          Vignette · Scanlines      PathReveal · Star    │
│          Pattern · Background                           │
│          TokenGlow · TokenBlur                          │
├─────────────────────────────────────────────────────────┤
│                      @framefx/core                       │
│    Motion tokens · Hooks · Components · Provider        │
│    useFade · useSlide · useScale · useAnimation         │
│    <Motion> · <FadeIn> · <SlideUp> · <ScaleIn>         │
│    MotionBuilder · sequence · parallel · stagger        │
│    motion.pop · motion.spin · motion.mask · motion.wipe │
│    useSequence · useParallel · useComposedMotion        │
├─────────────────────────────────────────────────────────┤
│                React · Remotion · Zod                    │
└─────────────────────────────────────────────────────────┘
```

All packages depend on `@framefx/core` for shared tokens and types (except `@framefx/vectors` which only depends on React and Remotion). The token system flows through React context via `MographProvider`, and all frame-based values auto-scale to the composition's FPS.

## Examples

The `apps/examples/` directory contains runnable Remotion compositions demonstrating FrameFX features. Use these as a starting point for your own projects or to explore the API.

```bash
# Run the examples locally
cd apps/examples
pnpm install
pnpm start
```

## Development

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Watch mode (all packages)
pnpm dev

# Type-check all packages
pnpm typecheck

# Run tests
pnpm test

# Clean all build artifacts
pnpm clean
```

### Project Structure

```
framefx/
├── apps/
│   └── examples/     # Runnable example compositions
├── packages/
│   ├── core/          # Tokens, hooks, motion components, motion composition API
│   ├── layout/        # Layout primitives
│   ├── text/          # Typography components
│   ├── transitions/   # Scene transitions
│   ├── fx/            # Visual effects
│   ├── vectors/       # SVG shapes
│   ├── recipes/       # Production compositions
│   └── studio/        # Remotion Studio integration
├── package.json       # Workspace root
├── pnpm-workspace.yaml
└── tsconfig.json      # Shared TypeScript config
```

### Build System

Each package uses [tsup](https://tsup.egoist.dev/) to produce:
- **CJS** (`dist/index.js`) -- CommonJS module
- **ESM** (`dist/index.mjs`) -- ES module
- **DTS** (`dist/index.d.ts`) -- TypeScript declarations

External dependencies (`react`, `remotion`, `@framefx/*`) are not bundled.

## Requirements

- Node.js >= 18
- React 18 or 19
- Remotion >= 4.0
- pnpm (workspace manager)

## License

MIT
