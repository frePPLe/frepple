import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'node:url'
const __dirname = dirname(fileURLToPath(import.meta.url))
export default defineConfig({
  base: '/static/wizard/spa/',
  build: {
    outDir: '../static/wizard/spa',
    emptyOutDir: true,
    lib: { entry: resolve(__dirname, 'src/router.js'), formats: ['es'], fileName: () => 'router.js' },
    rollupOptions: { external: ['vue', 'vue-router', 'pinia', '@spa'], output: { entryFileNames: 'router.js', chunkFileNames: '[name].js',
      assetFileNames: 'style.css' } },
  },
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@spa': fileURLToPath(new URL('../../common/frontend/src', import.meta.url)),
      '@common': fileURLToPath(new URL('../../common/frontend/src/common', import.meta.url)),
      '@wizard': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
