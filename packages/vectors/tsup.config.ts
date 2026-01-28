import { defineConfig } from 'tsup';
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: ['react', 'remotion', '@framefx/core'],
  sourcemap: true,
  splitting: false,
  treeshake: true,
});
