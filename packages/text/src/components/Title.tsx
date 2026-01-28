import React from 'react';
import { TextBase, type TextBaseProps } from './TextBase';

export type TitleProps = Omit<TextBaseProps, 'fontSize' | 'fontWeight'> & {
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

const sizeMap = { sm: 48, md: 64, lg: 80, xl: 120 };

export const Title: React.FC<TitleProps> = ({ size = 'lg', ...props }) => (
  <TextBase fontSize={sizeMap[size]} fontWeight={700} {...props} />
);
