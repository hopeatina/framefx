import React from 'react';
import { TextBase, type TextBaseProps } from './TextBase';

export type CaptionProps = Omit<TextBaseProps, 'fontSize'>;

export const Caption: React.FC<CaptionProps> = (props) => (
  <TextBase fontSize={12} color={props.color ?? 'rgba(255,255,255,0.7)'} {...props} />
);
