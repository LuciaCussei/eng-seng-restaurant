import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const VIRTUAL_PWA_ID = 'virtual:pwa-register';
const RESOLVED_VIRTUAL_PWA_ID = '\0' + VIRTUAL_PWA_ID;

/**
 * Standalone single-file HTML build config for GitHub / GitHub Pages export.
 * Bundles all React components, routes, styles, data, and translations into
 * one inline JS + one inline CSS asset (inlined into dist-single/index.html
 * by scripts/build-single-html.mjs). Does not affect the main AI Studio build.
 */
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'noop-virtual-pwa-register',
      resolveId(id) {
        if (id === VIRTUAL_PWA_ID) return RESOLVED_VIRTUAL_PWA_ID;
        return null;
      },
      load(id) {
        if (id === RESOLVED_VIRTUAL_PWA_ID) {
          return 'export function registerSW() { return () => Promise.resolve(); }';
        }
        return null;
      },
    },
  ],
  define: {
    'import.meta.env.VITE_SINGLE_FILE': JSON.stringify('true'),
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(rootDir, '.'),
    },
  },
  build: {
    target: 'es2020',
    outDir: 'dist-single',
    emptyOutDir: false,
    copyPublicDir: false,
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        codeSplitting: false,
        entryFileNames: '__bundle.js',
        chunkFileNames: '__bundle-[name].js',
        assetFileNames: '__asset-[name][extname]',
      },
    },
  },
});
