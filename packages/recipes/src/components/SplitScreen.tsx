import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

export interface SplitScreenProps {
  direction?: 'horizontal' | 'vertical';
  ratio?: number;
  gap?: number;
  animate?: boolean;
  delay?: number;
  style?: React.CSSProperties;
  children: [React.ReactNode, React.ReactNode];
}

export const SplitScreen: React.FC<SplitScreenProps> = ({
  direction = 'horizontal',
  ratio = 0.5,
  gap = 0,
  animate = true,
  delay = 0,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const isHorizontal = direction === 'horizontal';

  const revealProgress = animate
    ? interpolate(frame, [delay, delay + 20], [0, 1], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 1;

  const firstSize = `${ratio * 100}%`;
  const secondSize = `${(1 - ratio) * 100}%`;

  return (
    <AbsoluteFill style={{ display: 'flex', flexDirection: isHorizontal ? 'row' : 'column', gap, ...style }}>
      <div style={{
        flex: `0 0 calc(${firstSize} - ${gap / 2}px)`,
        overflow: 'hidden',
        clipPath: isHorizontal
          ? `inset(0 ${(1 - revealProgress) * 100}% 0 0)`
          : `inset(0 0 ${(1 - revealProgress) * 100}% 0)`,
      }}>
        {children[0]}
      </div>
      <div style={{
        flex: `0 0 calc(${secondSize} - ${gap / 2}px)`,
        overflow: 'hidden',
        clipPath: isHorizontal
          ? `inset(0 0 0 ${(1 - revealProgress) * 100}%)`
          : `inset(${(1 - revealProgress) * 100}% 0 0 0)`,
      }}>
        {children[1]}
      </div>
    </AbsoluteFill>
  );
};
