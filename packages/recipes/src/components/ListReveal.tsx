import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export interface ListRevealProps {
  items: string[];
  staggerDelay?: number;
  duration?: number;
  delay?: number;
  fontSize?: number;
  color?: string;
  bulletColor?: string;
  bulletStyle?: 'disc' | 'number' | 'check' | 'arrow' | 'none';
  gap?: number;
  style?: React.CSSProperties;
}

const bulletMap: Record<string, (i: number) => string> = {
  disc: () => '\u2022',
  number: (i) => `${i + 1}.`,
  check: () => '\u2713',
  arrow: () => '\u2192',
  none: () => '',
};

export const ListReveal: React.FC<ListRevealProps> = ({
  items,
  staggerDelay = 6,
  duration = 12,
  delay = 0,
  fontSize = 24,
  color = '#ffffff',
  bulletColor,
  bulletStyle = 'disc',
  gap = 16,
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, ...style }}>
      {items.map((item, i) => {
        const itemDelay = delay + i * staggerDelay;
        const opacity = interpolate(frame, [itemDelay, itemDelay + duration], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        const x = interpolate(frame, [itemDelay, itemDelay + duration], [20, 0], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
        });

        const bullet = bulletMap[bulletStyle](i);

        return (
          <div key={i} style={{
            fontSize,
            color,
            opacity,
            transform: `translateX(${x}px)`,
            display: 'flex',
            gap: 12,
          }}>
            {bullet && <span style={{ color: bulletColor ?? color, minWidth: 20 }}>{bullet}</span>}
            <span>{item}</span>
          </div>
        );
      })}
    </div>
  );
};
