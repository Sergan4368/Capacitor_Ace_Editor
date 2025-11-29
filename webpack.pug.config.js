const path = require('path');
const webpack = require('webpack');

module.exports = {
  entry: './node_modules/pug/lib/index.js',
  output: {
    path: path.resolve(__dirname, 'dist/js'),
    filename: 'pug.js',
    library: 'pug',
    libraryTarget: 'window'
  },
  resolve: {
    fallback: {
      fs: false,
      path: false,
      os: false, 
      util: false,
      assert: false,
      http: false,
      https: false,
      stream: false,
      zlib: false,
      net: false,
      tls: false,
      child_process: false
    }
  },
  plugins: [
    new webpack.ProvidePlugin({
      process: 'process/browser.js'
    })
  ],
  mode: 'production'
};