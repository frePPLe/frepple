import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  define: {
    'process.env.NODE_ENV': '"production"',
    __VUE_PROD_DEVTOOLS__: 'false',
  },
  build: {
    outDir: '../../../common/static/spa/vendor',
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      formats: ['es'],
      fileName: () => 'vue-router.js',
    },
    rollupOptions: {
      external: ['vue'],
      output: { entryFileNames: 'vue-router.js' },
    },
  },
  resolve: {
    alias: {
      vue: fileURLToPath(
        new URL(
          '../../../../node_modules/.pnpm/vue@3.5.43_typescript@5.9.3/node_modules/vue/dist/vue.esm-browser.prod.js',
          import.meta.url,
        ),
      ),
    },
  },
});
