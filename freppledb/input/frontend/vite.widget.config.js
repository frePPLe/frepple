/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { d3Interop } from '../../common/frontend/d3Interop.js';
import { mitLicenseBanner } from '../../common/frontend/licenseBanner.js';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import vueDevTools from 'vite-plugin-vue-devtools';
import { resolve, dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  // The i18n runtime references process.env.NODE_ENV, which does not exist
  // in browsers. Define it away so a widget rebuild never throws at import.
  define: {
    'process.env.NODE_ENV': JSON.stringify(
      process.env.NODE_ENV || 'production',
    ),
  },
  server: {
    // Allow any host to enable proper integration with Django
    host: '0.0.0.0',
    origin: 'http://localhost:5173', // Add this line
    // Enable CORS during development
    cors: true,
    hmr: {
      protocol: 'ws',
      host: 'localhost',
    },
  },
  build: {
    outDir: '../static',
    assetsDir: '../static',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        banner: mitLicenseBanner,
        entryFileNames: 'input/[name].js',
        chunkFileNames: 'input/[name].js',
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
    }),
    process.env.NODE_ENV !== 'production' && vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@input': fileURLToPath(new URL('./src', import.meta.url)),
      vue: 'vue/dist/vue.esm-bundler.js',
      '@spa': fileURLToPath(
        new URL('../../../common/frontend/src', import.meta.url),
      ),
      '@common': fileURLToPath(
        new URL('../../common/frontend/src/common', import.meta.url),
      ),
      '@translations': fileURLToPath(
        new URL('src/i18n/translations', import.meta.url),
      ),
    },
  },
  base: '/static/', // This ensures assets are loaded from the correct path
  css: {
    modules: {
      scopeBehaviour: 'local',
    },
  },
});
