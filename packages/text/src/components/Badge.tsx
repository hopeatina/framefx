import React from 'react';

export interface BadgeProps {
  text: string;
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  text,
  fontSize = 14,
  color = '#ffffff',
  backgroundColor = '#3B82F6',
  borderRadius = 4,
  style,
  className,
}) => (
  <span
    style={{
      display: 'inline-block',
      fontSize,
      fontWeight: 600,
      color,
      backgroundColor,
      borderRadius,
      padding: '4px 12px',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      ...style,
    }}
    className={className}
  >
    {text}
  </span>
);
