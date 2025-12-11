const typescript = require('rollup-plugin-typescript2');
const vue = require('@vitejs/plugin-vue');
const { babel } = require('@rollup/plugin-babel');
const pkg = require('./package.json');

module.exports = {
  input: 'src/index.ts',
  output: [
    {
      file: pkg.main,
      format: 'cjs',
      sourcemap: true,
      exports: 'named'
    },
    {
      file: pkg.module,
      format: 'esm',
      sourcemap: true
    }
  ],
  external: [
    'vue',
    'roughjs',
    '@babel/runtime'
  ],
  plugins: [
    vue({
      include: /\.vue$/,
    }),
    typescript({
      tsconfig: 'tsconfig.json',
      useTsconfigDeclarationDir: true,
      include: ['src/**/*', '../shared/**/*']
    }),
    babel({
      extensions: ['.ts', '.vue'],
      babelHelpers: 'runtime',
      exclude: 'node_modules/**',
      presets: ['@babel/preset-typescript'],
      plugins: ['@babel/plugin-transform-runtime']
    })
  ]
};
