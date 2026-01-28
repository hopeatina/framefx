import type { z } from 'zod';

/**
 * Calculate default props from a Zod schema for Remotion's `calculateMetadata`.
 * This extracts defaults from .optional() and .default() fields.
 */
export function defaultsFromSchema<T extends z.ZodObject<z.ZodRawShape>>(
  schema: T,
): z.infer<T> {
  const shape = schema.shape;
  const result: Record<string, unknown> = {};

  for (const [key, field] of Object.entries(shape)) {
    const zodField = field as z.ZodTypeAny;
    if ('_def' in zodField && zodField._def.defaultValue !== undefined) {
      result[key] = typeof zodField._def.defaultValue === 'function'
        ? zodField._def.defaultValue()
        : zodField._def.defaultValue;
    }
  }

  return result as z.infer<T>;
}

/**
 * Validate input props at runtime using the schema.
 * Useful in calculateMetadata for Remotion compositions.
 */
export function validateProps<T extends z.ZodObject<z.ZodRawShape>>(
  schema: T,
  props: unknown,
): z.infer<T> {
  return schema.parse(props);
}
