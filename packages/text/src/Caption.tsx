import React from 'react';

export interface CaptionProps {
  /** Font size in pixels */
  size?: number;
  /** Text color */
  color?: string;
  /** Text alignment */
  align?: React.CSSProperties['textAlign'];
  /** Font family */
  fontFamily?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** CSS class name */
  className?: string;
  /** Text content */
  children: React.ReactNode;
}

/**
 * Small caption text component.
 *
 * Renders small-format text suitable for labels, attributions,
 * timestamps, and other secondary information.
 */
export const Caption: React.FC<CaptionProps> = ({
  size = 14,
  color,
  align = 'left',
  fontFamily,
  style,
  className,
  children,
}) => {
  const textStyle: React.CSSProperties = {
    fontSize: `${size}px`,
    fontFamily: fontFamily ?? 'inherit',
    color: color ?? 'inherit',
    textAlign: align,
    lineHeight: 1.4,
    opacity: 0.8,
    margin: 0,
    padding: 0,
    ...style,
  };

  return (
    <span style={textStyle} className={className}>
      {children}
    </span>
  );
};
