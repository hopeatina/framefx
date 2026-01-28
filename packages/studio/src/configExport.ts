import type { DeepPartial, MotionTokens } from '@framefx/core';

/**
 * Serializes a token value to a TypeScript-compatible string representation.
 * Handles numbers, strings, arrays, and nested objects.
 */
function serializeValue(value: unknown, indent: number): string {
  const pad = '  '.repeat(indent);
  const innerPad = '  '.repeat(indent + 1);

  if (value === null || value === undefined) {
    return 'undefined';
  }

  if (typeof value === 'number') {
    return String(value);
  }

  if (typeof value === 'string') {
    return `'${value.replace(/'/g, "\\'")}'`;
  }

  if (typeof value === 'boolean') {
    return String(value);
  }

  if (Array.isArray(value)) {
    const items = value.map((v) => serializeValue(v, 0)).join(', ');
    return `[${items}]`;
  }

  if (typeof value === 'function') {
    // Skip functions (like stagger patterns) - they can't be serialized
    return '/* [function] */';
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) {
      return '{}';
    }

    const lines = entries.map(([key, val]) => {
      const serializedVal = serializeValue(val, indent + 1);
      // Use bare key if valid identifier, otherwise quote it
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `'${key}'`;
      return `${innerPad}${safeKey}: ${serializedVal},`;
    });

    return `{\n${lines.join('\n')}\n${pad}}`;
  }

  return String(value);
}

/**
 * Serializes a partial MotionTokens object to a formatted TypeScript object literal.
 *
 * @param tokens - The token overrides to serialize
 * @returns A formatted string of the tokens as a TypeScript object
 *
 * @example
 * ```ts
 * serializeTokens({ duration: { fast: 6, normal: 12 } });
 * // Returns:
 * // {
 * //   duration: {
 * //     fast: 6,
 * //     normal: 12,
 * //   },
 * // }
 * ```
 */
export function serializeTokens(tokens: DeepPartial<MotionTokens>): string {
  return serializeValue(tokens, 1);
}

/**
 * Generates a complete `framefx.config.ts` file string from a set of token overrides.
 * The output can be written directly to disk as a valid TypeScript configuration file.
 *
 * @param tokens - The token overrides to embed in the config
 * @returns A complete TypeScript config file as a string
 *
 * @example
 * ```ts
 * const configString = exportTokenConfig({
 *   duration: { enter: 12, exit: 8 },
 *   spring: { gentle: { stiffness: 150, damping: 16, mass: 1 } },
 * });
 *
 * // Write to disk:
 * // fs.writeFileSync('framefx.config.ts', configString);
 * ```
 */
export function exportTokenConfig(tokens: DeepPartial<MotionTokens>): string {
  const serialized = serializeTokens(tokens);

  return `import { defineConfig } from '@framefx/core';

export default defineConfig({
  tokens: ${serialized},
});
`;
}

/**
 * Generates a JSON representation of token overrides.
 * Useful for saving/loading presets or sending over the wire.
 *
 * @param tokens - The token overrides to serialize
 * @param pretty - Whether to format with indentation (default: true)
 * @returns JSON string of the tokens
 */
export function exportTokensAsJSON(
  tokens: DeepPartial<MotionTokens>,
  pretty = true,
): string {
  // Filter out functions (stagger patterns) since they can't be JSON-serialized
  const cleaned = JSON.parse(
    JSON.stringify(tokens, (_key, value) =>
      typeof value === 'function' ? undefined : value,
    ),
  );
  return JSON.stringify(cleaned, null, pretty ? 2 : undefined);
}
