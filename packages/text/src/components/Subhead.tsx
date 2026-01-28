import React from 'react';
import { TextBase, type TextBaseProps } from './TextBase';

export type SubheadProps = Omit<TextBaseProps, 'fontSize' | 'fontWeight'>;

export const Subhead: React.FC<SubheadProps> = (props) => (
  <TextBase fontSize={24} fontWeight={500} {...props} />
);
