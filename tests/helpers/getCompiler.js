import path from 'node:path';

import webpack from 'webpack';

const getCompiler = (entry, outputOptions = {}) => {
  const compiler = webpack({
    entry: entry || './index.js',
    mode: 'production',
    devtool: 'source-map',
    context: path.resolve(import.meta.dirname, '../fixtures'),
    output: {
      clean: true,
      ...outputOptions,
    },
  });

  return compiler;
};

export default getCompiler;
