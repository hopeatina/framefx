import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface SplitProps {
  ratio?: number; // fraction for first pane (0-1), default 0.5
  direction?: 'horizontal' | 'vertical';
  gap?: number;
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: [React.ReactNode, React.ReactNode];
}

export const Split: React.FC<SplitProps> = ({
  ratio = 0.5,
  direction = 'horizontal',
  gap = 0,
  fill = false,
  style,
  className,
  children,
}) => {
  const isHorizontal = direction === 'horizontal';
  const first = `${ratio * 100}%`;
  const second = `${(1 - ratio) * 100}%`;

  const merged: React.CSSProperties = {
    display: 'flex',
    flexDirection: isHorizontal ? 'row' : 'column',
    gap,
    ...style,
  };

  const Wrapper = fill ? AbsoluteFill : 'div';

  return (
    <Wrapper style={merged} className={className}>
      <div style={{ flex: `0 0 calc(${first} - ${gap / 2}px)`, overflow: 'hidden' }}>
        {children[0]}
      </div>
      <div style={{ flex: `0 0 calc(${second} - ${gap / 2}px)`, overflow: 'hidden' }}>
        {children[1]}
      </div>
    </Wrapper>
  );
};
