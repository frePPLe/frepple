import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve, dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// The frePPLe SPA is served by freppledb.spa's shell document; Vite only
// needs to emit the ES module bundle (plus its chunks/assets).
export default defineConfig({
  // Chunks and preload URLs must resolve under the deployed static path:
  // with the default base of '/' Vite emits them server-root-relative
  // (e.g. /OperationPlanView.js), which 404s and breaks module loading.
  base: '/static/spa/',
  build: {
    outDir: '../../static/spa',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/main.js'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
      },
    },
  },
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@spa': fileURLToPath(new URL('./src', import.meta.url)),
      // Shared library sources (utils, useBackend, directives) live one level up.
      '@common': fileURLToPath(new URL('../src', import.meta.url)),
      // Operationplan SPA (moved to input app) is loaded only by the registry.
      '@input': fileURLToPath(new URL('../../../input/frontend/src', import.meta.url)),
    },
  },
})
