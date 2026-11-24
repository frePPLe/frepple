import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { d3Interop } from './d3Interop.js'
import { resolve, dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export default defineConfig({
  base: '/static/spa/',
  build: {
    outDir: '../../common/static/spa',
    emptyOutDir: false,
    rollupOptions: {
      external: ['vue', 'vue-router', 'pinia', '@spa'],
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
  plugins: [d3Interop(), vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@spa': fileURLToPath(new URL('./src', import.meta.url)),
      '@common': fileURLToPath(new URL('./src/common', import.meta.url)),
      '@input': fileURLToPath(new URL('../../../freppledb/input/frontend/src', import.meta.url)),
      '@output': fileURLToPath(new URL('../../../freppledb/output/frontend/src', import.meta.url)),
    },
  },
})
