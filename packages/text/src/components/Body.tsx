import React from 'react';
import { TextBase, type TextBaseProps } from './TextBase';

export type BodyProps = Omit<TextBaseProps, 'fontSize'> & {
  size?: 'sm' | 'md' | 'lg';
};

const sizeMap = { sm: 14, md: 16, lg: 18 };

export const Body: React.FC<BodyProps> = ({ size = 'md', ...props }) => (
  <TextBase fontSize={sizeMap[size]} {...props} />
);
