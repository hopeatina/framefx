import React from 'react';
import { Stack } from './Stack';
import type { StackProps } from './Stack';

export type HStackProps = Omit<StackProps, 'direction'>;

/**
 * Horizontal stack shorthand.
 *
 * Renders a flex row with token-based gap spacing.
 * Equivalent to `<Stack direction="horizontal" />`.
 */
export const HStack: React.FC<HStackProps> = (props) => {
  return <Stack {...props} direction="horizontal" />;
};
