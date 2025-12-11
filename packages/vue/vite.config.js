import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import typescript from '@rollup/plugin-typescript';

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'rough-vue',
      fileName: (format) => `rough-vue.${format}.js`
    },
    rollupOptions: {
      external: ['vue', 'roughjs'],
      output: {
        globals: {
          vue: 'Vue',
          roughjs: 'rough'
        }
      },
      plugins: [
        typescript({
          tsconfig: './tsconfig.json'
        })
      ]
    }
  }
});