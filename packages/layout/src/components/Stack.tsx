import React from 'react';
import { AbsoluteFill } from 'remotion';

export interface StackProps {
  gap?: number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  direction?: 'column' | 'row';
  fill?: boolean;
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
}

const justifyMap: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
};

const alignMap: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
};

export const Stack: React.FC<StackProps> = ({
  gap = 0,
  align = 'stretch',
  justify = 'start',
  direction = 'column',
  fill = false,
  style,
  className,
  children,
}) => {
  const merged: React.CSSProperties = {
    display: 'flex',
    flexDirection: direction,
    gap,
    alignItems: alignMap[align] ?? align,
    justifyContent: justifyMap[justify] ?? justify,
    ...style,
  };

  if (fill) {
    return (
      <AbsoluteFill style={merged} className={className}>
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <div style={merged} className={className}>
      {children}
    </div>
  );
};

export const VStack: React.FC<Omit<StackProps, 'direction'>> = (props) => (
  <Stack {...props} direction="column" />
);

export const HStack: React.FC<Omit<StackProps, 'direction'>> = (props) => (
  <Stack {...props} direction="row" />
);
