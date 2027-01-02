/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import { d3Interop } from '../../common/frontend/d3Interop.js';
import { mitLicenseBanner } from '../../common/frontend/licenseBanner.js';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
export default defineConfig(({ mode }) => ({
  base: '/static/forecast/spa/',
  // The i18n runtime references process.env.NODE_ENV, which does not exist
  // in browsers and would throw at import time, unloadable the whole entry.
  define: {
    'process.env.NODE_ENV': JSON.stringify(
      process.env.NODE_ENV || 'production',
    ),
  },
  build: {
    outDir: '../static/forecast/spa',
    emptyOutDir: false,
    minify: mode !== 'debug',
    sourcemap: mode === 'debug',
    lib: {
      entry: resolve(__dirname, 'src/main.js'),
      formats: ['es'],
      fileName: () => `main${mode === 'debug' ? '.debug' : ''}.js`,
    },
    rollupOptions: {
      external: ['vue', 'vue-router', 'pinia', '@spa'],
      output: {
        banner: mitLicenseBanner,
        entryFileNames: `main${mode === 'debug' ? '.debug' : ''}.js`,
        chunkFileNames: `[name]${mode === 'debug' ? '.debug' : ''}.js`,
        // Stable per-app stylesheet name: the shell injects
        // <static>/<app>/spa/style.css next to each loaded app bundle.
        assetFileNames: 'style.css',
      },
    },
  },
  plugins: [
    d3Interop(),
    vue(),
    VueI18nPlugin({
      include: resolve(__dirname, './src/i18n/translations/*.json'),
      runtimeOnly: false,
      fullInstall: true,
      forceStringify: false,
      strictMessage: false,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@spa': fileURLToPath(
        new URL('../../common/frontend/src', import.meta.url),
      ),
      '@common': fileURLToPath(
        new URL('../../common/frontend/src/common', import.meta.url),
      ),
      '@forecast': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}));
