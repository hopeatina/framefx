import React from 'react';
import { TextBase, type TextBaseProps } from './TextBase';

export type KickerProps = Omit<TextBaseProps, 'fontSize' | 'fontWeight' | 'textTransform' | 'letterSpacing'>;

export const Kicker: React.FC<KickerProps> = (props) => (
  <TextBase
    fontSize={14}
    fontWeight={600}
    textTransform="uppercase"
    letterSpacing={2}
    {...props}
  />
);
