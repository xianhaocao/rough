const typescript = require('rollup-plugin-typescript2');
const { babel } = require('@rollup/plugin-babel');
const { nodeResolve } = require('@rollup/plugin-node-resolve');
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
    'react',
    'react-dom',
    'roughjs',
    '@babel/runtime'
  ],
  plugins: [
    nodeResolve({
      extensions: ['.ts', '.tsx']
    }),
    typescript({
      tsconfig: 'tsconfig.json',
      useTsconfigDeclarationDir: true,
      include: ['src/**/*', '../shared/**/*']
    }),
    babel({
      extensions: ['.ts', '.tsx'],
      babelHelpers: 'runtime',
      exclude: 'node_modules/**',
      presets: ['@babel/preset-typescript', '@babel/preset-react'],
      plugins: ['@babel/plugin-transform-runtime']
    })
  ]
}
