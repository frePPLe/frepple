/*
 * Copyright (C) 2026 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import { d3Interop } from '../../common/frontend/d3Interop.js';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
export default defineConfig({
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
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/main.js'),
      formats: ['es'],
      fileName: () => 'main.js',
    },
    rollupOptions: {
      external: ['vue', 'vue-router', 'pinia', '@spa'],
      output: {
        entryFileNames: 'main.js',
        chunkFileNames: '[name].js',
        // Stable per-app stylesheet name: the shell injects
        // <static>/<app>/spa/style.css next to each loaded main.js.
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
});
