/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import { d3Interop } from '../d3Interop.js';
import { mitLicenseBanner } from '../licenseBanner.js';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
export default defineConfig(({ mode }) => ({
  define: {
    'process.env.NODE_ENV': JSON.stringify(
      process.env.NODE_ENV || 'production',
    ),
  },
  build: {
    outDir: '../../../common/static/spa',
    emptyOutDir: false,
    minify: mode !== 'debug',
    sourcemap: mode === 'debug',
    lib: {
      entry: resolve(__dirname, '../src/shared/index.js'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue', 'vue-router', 'pinia'],
      output: {
        banner: mitLicenseBanner,
        entryFileNames: `shared${mode === 'debug' ? '.debug' : ''}.js`,
        chunkFileNames: `[name]${mode === 'debug' ? '.debug' : ''}.js`,
      },
    },
  },
  plugins: [
    d3Interop(),
    vue(),
    VueI18nPlugin({
      include: resolve(__dirname, '../src/i18n/translations/*.json'),
      runtimeOnly: false,
      fullInstall: true,
      forceStringify: false,
      strictMessage: false,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url)),
      '@spa': fileURLToPath(new URL('../src', import.meta.url)),
      '@common': fileURLToPath(new URL('../../src/common', import.meta.url)),
      '@input': fileURLToPath(
        new URL('../../../../freppledb/input/frontend/src', import.meta.url),
      ),
    },
  },
}));
