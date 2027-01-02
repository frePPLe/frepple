/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import { d3Interop } from './d3Interop.js';
import { mitLicenseBanner } from './licenseBanner.js';
import { resolve, dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig(({ mode }) => ({
  base: '/static/spa/',
  define: {
    'process.env.NODE_ENV': JSON.stringify(
      process.env.NODE_ENV || 'production',
    ),
  },
  build: {
    outDir: '../../common/static/spa',
    emptyOutDir: false,
    minify: mode !== 'debug',
    sourcemap: mode === 'debug',
    rollupOptions: {
      external: ['vue', 'vue-router', 'pinia', '@spa'],
      input: {
        main: resolve(__dirname, 'src/main.js'),
      },
      output: {
        banner: mitLicenseBanner,
        entryFileNames: `[name]${mode === 'debug' ? '.debug' : ''}.js`,
        chunkFileNames: `[name]${mode === 'debug' ? '.debug' : ''}.js`,
        assetFileNames: '[name].[ext]',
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
      '@spa': fileURLToPath(new URL('./src', import.meta.url)),
      '@common': fileURLToPath(new URL('./src/common', import.meta.url)),
      '@input': fileURLToPath(
        new URL('../../../freppledb/input/frontend/src', import.meta.url),
      ),
    },
  },
}));
