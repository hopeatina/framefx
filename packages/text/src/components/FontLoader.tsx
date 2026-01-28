import React, { useEffect, useMemo } from 'react';

export interface FontConfig {
  /** Google Font family name (e.g. 'Inter', 'Roboto Mono') */
  family: string;
  /** Font weights to load (default: [400]) */
  weights?: number[];
  /** Font styles to load (default: ['normal']) */
  styles?: ('normal' | 'italic')[];
  /** Font-display strategy (default: 'swap') */
  display?: 'auto' | 'block' | 'swap' | 'fallback' | 'optional';
}

export interface FontLoaderProps {
  /** Array of font configurations to load */
  fonts: FontConfig[];
  /** Content to render after fonts are declared */
  children: React.ReactNode;
}

/**
 * Generates a Google Fonts CSS2 URL for a given font configuration.
 *
 * @example
 * googleFontUrl({ family: 'Inter', weights: [400, 700] })
 * // => 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap'
 */
export function googleFontUrl(config: FontConfig): string {
  const { family, weights = [400], styles = ['normal'], display = 'swap' } = config;
  const encodedFamily = encodeURIComponent(family);

  const hasItalic = styles.includes('italic');
  const hasNormal = styles.includes('normal');

  // Build axis specification
  // Google Fonts CSS2 API uses ital,wght axes
  const sortedWeights = [...weights].sort((a, b) => a - b);

  let axisSpec: string;

  if (hasItalic && hasNormal) {
    // Both normal and italic: use ital axis
    const tuples: string[] = [];
    for (const w of sortedWeights) {
      tuples.push(`0,${w}`);
    }
    for (const w of sortedWeights) {
      tuples.push(`1,${w}`);
    }
    axisSpec = `ital,wght@${tuples.join(';')}`;
  } else if (hasItalic) {
    // Italic only
    const tuples = sortedWeights.map((w) => `1,${w}`);
    axisSpec = `ital,wght@${tuples.join(';')}`;
  } else {
    // Normal only (most common)
    axisSpec = `wght@${sortedWeights.join(';')}`;
  }

  return `https://fonts.googleapis.com/css2?family=${encodedFamily}:${axisSpec}&display=${display}`;
}

/**
 * Generates @font-face CSS declarations for a set of Google Font configurations.
 * Uses the Google Fonts CSS2 API via @import for simplicity and broad compatibility.
 */
function generateFontCSS(fonts: FontConfig[]): string {
  const imports = fonts.map((font) => {
    const url = googleFontUrl(font);
    return `@import url('${url}');`;
  });

  return imports.join('\n');
}

/**
 * Preloads a font by forcing the browser to fetch and render it.
 * Useful for ensuring fonts are available before Remotion rendering begins.
 *
 * @example
 * await loadFont({ family: 'Inter', weights: [400, 700] });
 */
export async function loadFont(config: FontConfig): Promise<void> {
  const { family, weights = [400], styles = ['normal'] } = config;

  // Inject the CSS import
  const url = googleFontUrl(config);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);

  // Wait for each weight/style combination to load via the FontFace API
  if (typeof document.fonts?.load === 'function') {
    const loadPromises: Promise<FontFace[]>[] = [];
    for (const weight of weights) {
      for (const style of styles) {
        const fontString = `${style === 'italic' ? 'italic ' : ''}${weight} 16px "${family}"`;
        loadPromises.push(document.fonts.load(fontString));
      }
    }
    await Promise.all(loadPromises);
  } else {
    // Fallback: wait for the link to load
    await new Promise<void>((resolve) => {
      link.addEventListener('load', () => resolve());
      link.addEventListener('error', () => resolve());
    });
  }
}

/**
 * Component that loads Google Fonts via CSS @import declarations
 * and renders children once the font declarations are injected.
 *
 * Works standalone without requiring @remotion/google-fonts.
 * Uses @import-based loading which is compatible with Remotion's
 * rendering pipeline.
 *
 * @example
 * <FontLoader fonts={[{ family: 'Inter', weights: [400, 700] }]}>
 *   <Title fontFamily="Inter">Hello</Title>
 * </FontLoader>
 */
export const FontLoader: React.FC<FontLoaderProps> = ({ fonts, children }) => {
  const cssContent = useMemo(() => generateFontCSS(fonts), [fonts]);

  useEffect(() => {
    // Trigger font loading via the FontFace API if available
    if (typeof document.fonts?.load === 'function') {
      for (const font of fonts) {
        const { family, weights = [400], styles = ['normal'] } = font;
        for (const weight of weights) {
          for (const fontStyle of styles) {
            const fontString = `${fontStyle === 'italic' ? 'italic ' : ''}${weight} 16px "${family}"`;
            document.fonts.load(fontString).catch(() => {
              // Silently handle load failures; the @import will still apply
            });
          }
        }
      }
    }
  }, [fonts]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: cssContent }} />
      {children}
    </>
  );
};
