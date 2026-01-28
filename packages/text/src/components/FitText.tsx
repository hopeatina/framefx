import React, { useRef, useEffect, useState, useCallback } from 'react';

export interface FitTextProps {
  /** Text content to auto-size */
  children: string;
  /** Maximum font size in pixels (default: 200) */
  maxFontSize?: number;
  /** Minimum font size in pixels (default: 10) */
  minFontSize?: number;
  /** Target width in pixels (if omitted, uses container width) */
  width?: number;
  /** Font family for measurement */
  fontFamily?: string;
  /** Font weight for measurement */
  fontWeight?: string | number;
  /** Line height multiplier */
  lineHeight?: number;
  /** Additional inline styles applied to the text element */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

/**
 * Auto-fitting text component that dynamically adjusts font size
 * to fill the available width.
 *
 * Uses a binary search approach to find the largest font size
 * that fits within the specified or container width. This is useful
 * for dynamic text that needs to fill a known space, such as
 * lower-thirds, title cards, or data-driven labels.
 *
 * @example
 * <FitText width={800} maxFontSize={120}>
 *   Dynamic headline text
 * </FitText>
 *
 * @example
 * <div style={{ width: 400 }}>
 *   <FitText fontFamily="Inter" fontWeight={700}>
 *     Auto-sized to parent
 *   </FitText>
 * </div>
 */
export const FitText: React.FC<FitTextProps> = ({
  children,
  maxFontSize = 200,
  minFontSize = 10,
  width,
  fontFamily,
  fontWeight = 400,
  lineHeight = 1.2,
  style,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(maxFontSize);

  const calculateFontSize = useCallback(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!measure) return;

    // Determine the target width
    const targetWidth = width ?? (container ? container.clientWidth : 0);
    if (targetWidth <= 0) {
      setFontSize(maxFontSize);
      return;
    }

    // Binary search for the optimal font size
    let low = minFontSize;
    let high = maxFontSize;
    let bestSize = minFontSize;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      measure.style.fontSize = `${mid}px`;
      measure.style.fontFamily = fontFamily ?? 'inherit';
      measure.style.fontWeight = String(fontWeight);
      measure.style.lineHeight = String(lineHeight);
      measure.style.whiteSpace = 'nowrap';
      measure.style.visibility = 'hidden';
      measure.style.position = 'absolute';

      const measuredWidth = measure.scrollWidth;

      if (measuredWidth <= targetWidth) {
        bestSize = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    setFontSize(bestSize);
  }, [children, width, maxFontSize, minFontSize, fontFamily, fontWeight, lineHeight]);

  useEffect(() => {
    calculateFontSize();
  }, [calculateFontSize]);

  // Recalculate on window resize if using container width
  useEffect(() => {
    if (width != null) return;

    const handleResize = () => calculateFontSize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [width, calculateFontSize]);

  const containerStyle: React.CSSProperties = {
    width: width != null ? `${width}px` : '100%',
    position: 'relative',
    overflow: 'hidden',
  };

  const textStyle: React.CSSProperties = {
    fontSize: `${fontSize}px`,
    fontFamily: fontFamily ?? 'inherit',
    fontWeight,
    lineHeight,
    whiteSpace: 'nowrap',
    margin: 0,
    padding: 0,
    ...style,
  };

  return (
    <div ref={containerRef} style={containerStyle} className={className}>
      {/* Hidden measurement element */}
      <span
        ref={measureRef}
        aria-hidden
        style={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        {children}
      </span>
      {/* Visible text */}
      <span style={textStyle}>{children}</span>
    </div>
  );
};
