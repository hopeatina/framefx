import React from 'react';
import { Stack } from './Stack';
import type { StackProps } from './Stack';

export type VStackProps = Omit<StackProps, 'direction'>;

/**
 * Vertical stack shorthand.
 *
 * Renders a flex column with token-based gap spacing.
 * Equivalent to `<Stack direction="vertical" />`.
 */
export const VStack: React.FC<VStackProps> = (props) => {
  return <Stack {...props} direction="vertical" />;
};
