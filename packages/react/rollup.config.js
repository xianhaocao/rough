import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/rough-react.cjs.js',
      format: 'cjs',
      sourcemap: true
    },
    {
      file: 'dist/rough-react.esm.js',
      format: 'es',
      sourcemap: true
    }
  ],
  plugins: [
    resolve(),
    typescript({
      tsconfig: './tsconfig.json'
    }),
    terser()
  ],
  external: ['react', 'react-dom', 'roughjs']
};
