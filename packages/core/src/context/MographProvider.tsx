import React, { createContext, useContext, useMemo } from 'react';
import { useVideoConfig } from 'remotion';
import type { MotionTokens, DeepPartial } from '../tokens/types';
import { defaultTokens } from '../tokens/defaults';
import { convertTokensToFps } from '../tokens/convert';

const MographContext = createContext<MotionTokens>(defaultTokens);

function deepMerge<T extends Record<string, unknown>>(
  base: T,
  overrides: DeepPartial<T>,
): T {
  const result = { ...base };
  for (const key in overrides) {
    const val = overrides[key];
    if (
      val !== undefined &&
      typeof val === 'object' &&
      !Array.isArray(val) &&
      val !== null
    ) {
      result[key] = deepMerge(
        base[key] as Record<string, unknown>,
        val as DeepPartial<Record<string, unknown>>,
      ) as T[Extract<keyof T, string>];
    } else if (val !== undefined) {
      result[key] = val as T[Extract<keyof T, string>];
    }
  }
  return result;
}

export interface MographProviderProps {
  /** Partial token overrides merged onto defaults */
  tokens?: DeepPartial<MotionTokens>;
  children: React.ReactNode;
}

/**
 * Provides motion tokens to all @framefx components.
 * Automatically detects composition FPS and converts tokens.
 * Optional — components fall back to defaults when no provider exists.
 */
export const MographProvider: React.FC<MographProviderProps> = ({
  tokens: customTokens,
  children,
}) => {
  const { fps } = useVideoConfig();

  const tokens = useMemo(() => {
    const merged = customTokens
      ? deepMerge(defaultTokens as unknown as Record<string, unknown>, customTokens as unknown as DeepPartial<Record<string, unknown>>) as unknown as MotionTokens
      : defaultTokens;
    return convertTokensToFps(merged, fps);
  }, [customTokens, fps]);

  return (
    <MographContext.Provider value={tokens}>
      {children}
    </MographContext.Provider>
  );
};

/**
 * Access the current motion tokens (FPS-adjusted).
 * Works with or without a MographProvider — defaults are always available.
 */
export const useTokens = (): MotionTokens => useContext(MographContext);
