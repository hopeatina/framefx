import React, { useRef, useEffect, useState, useCallback } from 'react';

export type TitleFit = 'width' | 'height' | 'both' | 'none';
export type TitleWeight = 'normal' | 'bold' | 'light';

export interface TitleProps {
  /** How the title should fit its container */
  fit?: TitleFit;
  /** Maximum font size in pixels */
  maxSize?: number;
  /** Minimum font size in pixels */
  minSize?: number;
  /** Text alignment */
  align?: React.CSSProperties['textAlign'];
  /** Font weight */
  weight?: TitleWeight;
  /** Font family */
  fontFamily?: string;
  /** Text color */
  color?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Text content */
  children: React.ReactNode;
}

const WEIGHT_MAP: Record<TitleWeight, number> = {
  light: 300,
  normal: 400,
  bold: 700,
};

/**
 * Auto-fitting title component.
 *
 * When `fit` is set to 'width', 'height', or 'both', the font size
 * automatically scales to fill the available container space while
 * staying within the min/max size bounds.
 */
export const Title: React.FC<TitleProps> = ({
  fit = 'none',
  maxSize = 120,
  minSize = 24,
  align = 'center',
  weight = 'bold',
  fontFamily,
  color,
  style,
  className,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(maxSize);

  const calculateFit = useCallback(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text || fit === 'none') {
      setFontSize(maxSize);
      return;
    }

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    // Binary search for the best font size
    let low = minSize;
    let high = maxSize;
    let bestSize = minSize;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      text.style.fontSize = `${mid}px`;

      const textWidth = text.scrollWidth;
      const textHeight = text.scrollHeight;

      let fits = true;
      if (fit === 'width' || fit === 'both') {
        fits = fits && textWidth <= containerWidth;
      }
      if (fit === 'height' || fit === 'both') {
        fits = fits && textHeight <= containerHeight;
      }

      if (fits) {
        bestSize = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    setFontSize(bestSize);
  }, [fit, maxSize, minSize]);

  useEffect(() => {
    calculateFit();
  }, [calculateFit, children]);

  const containerStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent:
      align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
    overflow: 'hidden',
  };

  const textStyle: React.CSSProperties = {
    fontSize: `${fontSize}px`,
    fontWeight: WEIGHT_MAP[weight],
    fontFamily: fontFamily ?? 'inherit',
    color: color ?? 'inherit',
    textAlign: align,
    lineHeight: 1.1,
    whiteSpace: fit !== 'none' ? 'nowrap' : undefined,
    margin: 0,
    padding: 0,
    ...style,
  };

  return (
    <div ref={containerRef} style={containerStyle} className={className}>
      <span ref={textRef} style={textStyle}>
        {children}
      </span>
    </div>
  );
};
