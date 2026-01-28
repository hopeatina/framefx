import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { useTokens } from '@framefx/core';
import type { StaggerToken } from '@framefx/core';

export type ListStyle = 'bullet' | 'number' | 'check' | 'custom';

export type ListAnimation = 'fade-slide' | 'fade' | 'scale';

export interface ListRevealProps {
  /** Items to display */
  items: string[];
  /** List marker style */
  style?: ListStyle;
  /** Stagger delay between items (token name or frame count) */
  stagger?: StaggerToken | number;
  /** Animation type for each item */
  animation?: ListAnimation;
  /** Custom icon for 'custom' style */
  icon?: React.ReactNode;
  /** Custom inline styles */
  customStyle?: React.CSSProperties;
  /** CSS class name */
  className?: string;
}

const getMarker = (
  style: ListStyle,
  index: number,
  icon?: React.ReactNode,
): React.ReactNode => {
  switch (style) {
    case 'bullet':
      return (
        <span style={{ marginRight: 12, color: 'rgba(255,255,255,0.5)' }}>
          {'\u2022'}
        </span>
      );
    case 'number':
      return (
        <span
          style={{
            marginRight: 12,
            color: 'rgba(255,255,255,0.5)',
            fontVariantNumeric: 'tabular-nums',
            minWidth: 28,
            display: 'inline-block',
          }}
        >
          {String(index + 1).padStart(2, '0')}.
        </span>
      );
    case 'check':
      return (
        <span style={{ marginRight: 12, color: '#4ade80' }}>
          {'\u2713'}
        </span>
      );
    case 'custom':
      return (
        <span style={{ marginRight: 12 }}>
          {icon}
        </span>
      );
    default:
      return null;
  }
};

export const ListReveal: React.FC<ListRevealProps> = ({
  items,
  style = 'bullet',
  stagger = 'normal',
  animation = 'fade-slide',
  icon,
  customStyle,
  className,
}) => {
  const frame = useCurrentFrame();
  const tokens = useTokens();

  const staggerDelay =
    typeof stagger === 'number' ? stagger : tokens.stagger[stagger];

  const animationDuration = tokens.duration.enter;

  return (
    <AbsoluteFill
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...customStyle,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          padding: '0 80px',
        }}
      >
        {items.map((item, index) => {
          const delay = index * staggerDelay;
          const itemStart = delay;
          const itemEnd = delay + animationDuration;

          const opacity = interpolate(
            frame,
            [itemStart, itemEnd],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );

          let transform = '';
          if (animation === 'fade-slide') {
            const slideY = interpolate(
              frame,
              [itemStart, itemEnd],
              [20, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            );
            transform = `translateY(${slideY}px)`;
          } else if (animation === 'scale') {
            const scale = interpolate(
              frame,
              [itemStart, itemEnd],
              [0.8, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            );
            transform = `scale(${scale})`;
          }

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 28,
                fontWeight: 400,
                color: '#ffffff',
                fontFamily: 'sans-serif',
                opacity,
                transform,
                lineHeight: 1.4,
              }}
            >
              {getMarker(style, index, icon)}
              {item}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
