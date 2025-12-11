import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import { createFilter } from '@rollup/pluginutils';
import { parse, compileScript } from 'vue/compiler-sfc';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/rough-vue.cjs.js',
      format: 'cjs',
      sourcemap: true
    },
    {
      file: 'dist/rough-vue.esm.js',
      format: 'es',
      sourcemap: true
    }
  ],
  plugins: [
    resolve(),
    { // Custom Vue plugin for SFC support
      name: 'vue-sfc',
      transform(code, id) {
        if (!id.endsWith('.vue')) return;
        const filter = createFilter('**/*.vue');
        if (!filter(id)) return;
        const { descriptor } = parse(code, { filename: id });
        if (descriptor.scriptSetup) {
          const result = compileScript(descriptor, { filename: id });
          return {
            code: result.content,
            map: null
          };
        }
      }
    },
    typescript({
      tsconfig: './tsconfig.json'
    }),
    terser()
  ],
  external: ['vue', 'roughjs']
};
