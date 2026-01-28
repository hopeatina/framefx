import React from 'react';
import { TextBase, type TextBaseProps } from './TextBase';

export type HeadlineProps = Omit<TextBaseProps, 'fontSize' | 'fontWeight'> & {
  size?: 'sm' | 'md' | 'lg';
};

const sizeMap = { sm: 32, md: 40, lg: 48 };

export const Headline: React.FC<HeadlineProps> = ({ size = 'md', ...props }) => (
  <TextBase fontSize={sizeMap[size]} fontWeight={600} {...props} />
);
