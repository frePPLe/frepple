import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'node:url'
const __dirname = dirname(fileURLToPath(import.meta.url))
export default defineConfig({
  build: {
    outDir: '../../../common/static/spa',
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, '../src/shared/index.js'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue', 'vue-router', 'pinia'],
      output: {
        entryFileNames: 'shared.js',
        chunkFileNames: '[name].js',
      },
    },
  },
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url)),
      '@spa': fileURLToPath(new URL('../src', import.meta.url)),
      '@common': fileURLToPath(new URL('../../src/common', import.meta.url)),
      '@input': fileURLToPath(new URL('../../../../freppledb/input/frontend/src', import.meta.url)),
    },
  },
})
