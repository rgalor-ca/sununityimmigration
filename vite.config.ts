/// <reference types="vitest" />

import analog from '@analogjs/platform';
import { defineConfig } from 'vite';
import viteTsConfigPaths from 'vite-tsconfig-paths';

export default defineConfig(({ mode }) => ({
  root: __dirname,
  cacheDir: './node_modules/.vite',
  build: {
    outDir: './dist/client',
    reportCompressedSize: true,
    target: ['es2022'],
  },
  plugins: [
    analog({
      ssr: false,
      static: true,
      disableTypeChecking: true,
      fastCompile: true,
      prerender: {
        routes: [],
      },
    }),
    viteTsConfigPaths(),
  ],
  server: {
    fs: {
      allow: ['.'],
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['**/*.spec.ts'],
    reporters: ['default'],
    setupFiles: ['src/test-setup.ts'],
  },
  define: {
    'import.meta.vitest': mode !== 'production',
  },
}));
