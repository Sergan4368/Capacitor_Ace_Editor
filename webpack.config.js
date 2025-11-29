// const path = require('path');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const CopyWebpackPlugin = require('copy-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

// module.exports = {
//   // Включаем файловое кеширование для ускорения пересборки
//   cache: {
//     type: 'filesystem',
//   },
//   entry: {
//     main: './src/main.js',
//   },
//   output: {
//     filename: '[name].js',
//     path: path.resolve(__dirname, 'dist'),
//     clean: true
//   },
//   module: {
//     rules: [
//       {
//         test: /\.js$/,
//         exclude: /node_modules/,
//         use: {
//           loader: 'babel-loader',
//           options: {
//             presets: ['@babel/preset-env'],
//           },
//         },
//       },
//     ],
//   },
//   plugins: [
//     new HtmlWebpackPlugin({
//       template: './src/index.html',
//       filename: 'index.html',
//       inject: 'body',
//       scriptLoading: 'defer',
//     }),
//     new CopyWebpackPlugin({
//       patterns: [
//         {
//           from: 'src/img',
//           to: 'img',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/css',
//           to: 'css',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/fonts',
//           to: 'fonts',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/js',
//           to: 'js',
//           noErrorOnMissing: true,
//         },
//       ],
//     }),
//     new MiniCssExtractPlugin({
//       filename: 'css/styles.css',
//     }),
//   ],
//   optimization: {
//     // Отключаем разбиение кода для быстрой пересборки
//    // splitChunks: false,
//      splitChunks: {
//       chunks: 'all', // Разбиваем код на чанки
//     },
//     runtimeChunk: false,
//     minimizer: [
//       '...',
//       new CssMinimizerPlugin(), // Минимизация CSS
//     ],
//   },
// devServer: {
//   static: path.resolve(__dirname, 'dist'),
//   port: 3000,
//   hot: true,
//   liveReload: true,
//   allowedHosts: 'all',
//   host: '0.0.0.0',
//   watchFiles: ['src/**/*'],
//   headers: {
//     'Access-Control-Allow-Origin': '*',
//     'Cache-Control': 'no-store', // Отключает кэширование в браузере
//   },
//   setupMiddlewares: (middlewares, devServer) => {
//     devServer.app.use((req, res, next) => {
//       res.setHeader('Cache-Control', 'no-store'); // Отключает кэширование
//       next();
//     });
//     return middlewares;
//   },
// },
//   ignoreWarnings: [
//     {
//       module: /sass\.dart\.js/   // игнорируем предупреждения, связанные с sass.dart.js
//     }
//   ],
//   devtool: 'source-map' // 🔑 вот тут подключается sourcemap это вставил 18.09.2025
// }; 






//Весь код этот добавлен 18.09.2025
// const path = require('path');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const CopyWebpackPlugin = require('copy-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
// const webpack = require('webpack'); // 🔑 Нужно для ProvidePlugin

// module.exports = {
//   // Включаем файловое кеширование для ускорения пересборки
//   cache: {
//     type: 'filesystem',
//   },
//   entry: {
//     main: './src/main.js',
//   },
//   output: {
//     filename: '[name].js',
//     path: path.resolve(__dirname, 'dist'),
//     clean: true
//   },
//   module: {
//     rules: [
//       {
//         test: /\.js$/,
//        exclude: /node_modules/,
//         use: {
//           loader: 'babel-loader',
//           options: {
//             presets: ['@babel/preset-env'],
//           },
//         },
//       },
//     ],
//   },
//   plugins: [
//     new HtmlWebpackPlugin({
//       template: './src/index.html',
//       filename: 'index.html',
//       inject: 'body',
//       scriptLoading: 'defer',
//     }),
//     new CopyWebpackPlugin({
//       patterns: [
//         {
//           from: 'src/img',
//           to: 'img',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/css',
//           to: 'css',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/fonts',
//           to: 'fonts',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/js',
//           to: 'js',
//           noErrorOnMissing: true,
//         },
//       ],
//     }),
//     new MiniCssExtractPlugin({
//       filename: 'css/styles.css',
//     }),
//   ],
//   optimization: {
//     splitChunks: {
//       chunks: 'all', // Разбиваем код на чанки
//     },
//     runtimeChunk: false,
//     minimizer: [
//       '...',
//       new CssMinimizerPlugin(), // Минимизация CSS
//     ],
//   },
//   devServer: {
//     static: path.resolve(__dirname, 'dist'),
//     port: 3000,
//     hot: true,
//     liveReload: true,
//     allowedHosts: 'all',
//     host: '0.0.0.0',
//     watchFiles: ['src/**/*'],
//     headers: {
//       'Access-Control-Allow-Origin': '*',
//       'Cache-Control': 'no-store', // Отключает кэширование в браузере
//     },
//     setupMiddlewares: (middlewares, devServer) => {
//       devServer.app.use((req, res, next) => {
//         res.setHeader('Cache-Control', 'no-store'); // Отключает кэширование
//         next();
//       });
//       return middlewares;
//     },
//   },
//   ignoreWarnings: [
//     {
//       module: /sass\.dart\.js/   // игнорируем предупреждения, связанные с sass.dart.js
//     }
//   ],
//   devtool: 'source-map' // 🔑 тут подключен sourcemap  
// };












// const path = require('path');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const CopyWebpackPlugin = require('copy-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const TerserPlugin = require('terser-webpack-plugin');

// module.exports = {
//   entry: {
//     main: './src/main.js',
//   },
//   output: {
//     filename: '[name].js',
//     path: path.resolve(__dirname, 'dist'),
//     clean: true,
//   },
//   module: {
//     rules: [
//       {
//         test: /\.js$/,
//         exclude: /node_modules/,
//         use: {
//           loader: 'babel-loader',
//           options: {
//             presets: ['@babel/preset-env'],
//           },
//         },
//       },
//       {
//         test: /\.css$/,
//         use: [MiniCssExtractPlugin.loader, 'css-loader'],
//       },
//     ],
//   },
//   plugins: [
//     new HtmlWebpackPlugin({
//       template: './src/index.html',
//       filename: 'index.html',
//       inject: 'body',
//       scriptLoading: 'defer',
//     }),
//     new CopyWebpackPlugin({
//       patterns: [
//         {
//           from: 'src/img',
//           to: 'img',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/css',
//           to: 'css',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/fonts',
//           to: 'fonts',
//           noErrorOnMissing: true,
//         },
//         {
//           from: 'src/js',
//           to: 'js',
//           noErrorOnMissing: true,
//         },
//       ],
//     }),
//     new MiniCssExtractPlugin({
//       filename: 'css/styles.css',
//     }),
//   ],
//   optimization: {
//     minimize: true, // Минимизировать все файлы по умолчанию
//     minimizer: [
//       new TerserPlugin({
//         test: /\.js$/, // Минимизация только для JavaScript файлов
//         exclude: /main\.js$/, // Исключить bundle.js из минимизации
//       }),
//     ],
//     splitChunks: false,
//     runtimeChunk: false,
//   },
//   devServer: {
//     static: path.resolve(__dirname, 'dist'),
//     port: 3000,
//     hot: true,
//     liveReload: true,
//     allowedHosts: 'all',
//     host: '0.0.0.0',
//     watchFiles: ['src/**/*'],
//     headers: {
//       'Access-Control-Allow-Origin': '*',
//       'Cache-Control': 'no-store',
//     },
//     setupMiddlewares: (middlewares, devServer) => {
//       devServer.app.use((req, res, next) => {
//         res.setHeader('Cache-Control', 'no-store');
//         next();
//       });
//       return middlewares;
//     },
//   },
// };









// const path = require('path');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const CopyWebpackPlugin = require('copy-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

// module.exports = (env, argv) => {
//   const isProduction = argv.mode === 'production';
//   return {
//     // Включаем файловое кеширование для ускорения пересборки
//     cache: {
//       type: 'filesystem',
//     },
//     entry: {
//       main: './src/main.js',
//     },
//     output: {
//       filename: '[name].js',
//       path: path.resolve(__dirname, 'dist'),
//       clean: true
//     },
//     module: {
//       rules: [
//         {
//           test: /\.js$/,
//           exclude: /node_modules/,
//           use: {
//             loader: 'babel-loader',
//             options: {
//               presets: ['@babel/preset-env'],
//             },
//           },
//         },
//       ],
//     },
//     plugins: [
//       new HtmlWebpackPlugin({
//         template: './src/index.html',
//         filename: 'index.html',
//         inject: 'body',
//         scriptLoading: 'defer',
//       }),
//       new CopyWebpackPlugin({
//         patterns: [
//           {
//             from: 'src/img',
//             to: 'img',
//             noErrorOnMissing: true,
//           },
//           {
//             from: 'src/css',
//             to: 'css',
//             noErrorOnMissing: true,
//           },
//           {
//             from: 'src/fonts',
//             to: 'fonts',
//             noErrorOnMissing: true,
//           },
//           {
//             from: 'src/js',
//             to: 'js',
//             noErrorOnMissing: true,
//           },
//         ],
//       }),
//       new MiniCssExtractPlugin({
//         filename: 'css/styles.css',
//       }),
//     ],
//     optimization: {
//       // Отключаем разбиение кода для быстрой пересборки
//       // splitChunks: false,
//       splitChunks: {
//         chunks: 'all', // Разбиваем код на чанки
//       },
//       runtimeChunk: false,
//       minimizer: [
//         '...',
//         new CssMinimizerPlugin(), // Минимизация CSS
//       ],
//     },
//     devServer: {
//       static: path.resolve(__dirname, 'dist'),
//       port: 3000,
//       hot: true,
//       liveReload: true,
//       allowedHosts: 'all',
//       host: '0.0.0.0',
//       watchFiles: ['src/**/*'],
//       headers: {
//         'Access-Control-Allow-Origin': '*',
//         'Cache-Control': 'no-store', 
//       },
//       setupMiddlewares: (middlewares, devServer) => {
//         devServer.app.use((req, res, next) => {
//           res.setHeader('Cache-Control', 'no-store'); // Отключает кэширование
//           next();
//         });
//         return middlewares;
//       },
//     },
//     ignoreWarnings: [
//       {
//         module: /sass\.dart\.js/   // игнорируем предупреждения, связанные с sass.dart.js
//       }
//     ],
//     devtool: isProduction ? false : 'source-map' // source-map только для dev, в prod отключено более новая версия кода
//   };
// };














///КОД для удаления ненужных стилей и их соединения,причёсывания для продакшена
// const path = require('path');
// const glob = require('glob');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const CopyWebpackPlugin = require('copy-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
// const { PurgeCSSPlugin } = require('purgecss-webpack-plugin');

// const PATHS = {
//   src: path.join(__dirname, 'src')
// };

// module.exports = (env, argv) => {
//   const isProduction = argv.mode === 'production';

//   return {
//     cache: {
//       type: 'filesystem',
//     },
//     entry: {
//       main: './src/main.js',
//     },
//     output: {
//       filename: '[name].js',
//       path: path.resolve(__dirname, 'dist'),
//       clean: true,
//     },
//     module: {
//       rules: [
//         {
//           test: /\.js$/,
//           exclude: /node_modules/,
//           use: {
//             loader: 'babel-loader',
//             options: {
//               presets: ['@babel/preset-env'],
//             },
//           },
//         },
//         {
//           test: /\.css$/,
//           use: [
//             isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
//             'css-loader',
//             ...(isProduction
//               ? [
//                   {
//                     loader: 'postcss-loader',
//                     options: {
//                       postcssOptions: {
//                         plugins: [
//                           require('postcss-merge-longhand')(),
//                           require('postcss-merge-rules')(),
//                           require('postcss-discard-duplicates')(),
//                         ],
//                       },
//                     },
//                   },
//                 ]
//               : []),
//           ],
//         },
//         {
//           test: /\.less$/,
//           use: [
//             isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
//             'css-loader',
//             ...(isProduction
//               ? [
//                   {
//                     loader: 'postcss-loader',
//                     options: {
//                       postcssOptions: {
//                         plugins: [
//                           require('postcss-merge-longhand')(),
//                           require('postcss-merge-rules')(),
//                           require('postcss-discard-duplicates')(),
//                         ],
//                       },
//                     },
//                   },
//                 ]
//               : []),
//             'less-loader', // компиляция LESS → CSS
//           ],
//         },
//       ],
//     },
//     plugins: [
//       new HtmlWebpackPlugin({
//         template: './src/index.html',
//         filename: 'index.html',
//         inject: 'body',
//         scriptLoading: 'defer',
//       }),
//       new CopyWebpackPlugin({
//         patterns: [
//           { from: 'src/img', to: 'img', noErrorOnMissing: true },
//           { from: 'src/css', to: 'css', noErrorOnMissing: true },
//           { from: 'src/fonts', to: 'fonts', noErrorOnMissing: true },
//           { from: 'src/js', to: 'js', noErrorOnMissing: true },
//         ],
//       }),
//       new MiniCssExtractPlugin({
//         filename: 'css/styles.css',
//       }),
//       ...(isProduction
//         ? [
//             new PurgeCSSPlugin({
//               paths: glob.sync(`${PATHS.src}/**/*.{js,html,css,less}`, {
//                 nodir: true,
//               }),
//               safelist: {
//                 standard: ['active', 'hide', 'show'], //standard → точные имена классов
//                 deep: [/^active/, /^select-/],  //регулярные выражения,классы начинающиеся на active
//               },
//             }),
//           ]
//         : []),
//     ],
//       optimization: {
//       splitChunks: {
//         chunks: 'all',
//       },
//       runtimeChunk: false,
//       minimize: true, // всегда минимизируем
//       minimizer: [
//         '...', // оставляем стандартную минификацию JS через Terser
//         new CssMinimizerPlugin({
//           minimizerOptions: {
//             preset: [
//               'default',
//               {
//                 discardComments: { removeAll: true },
//               },
//             ],
//           },
//         }),
//       ],
//     },
//       devServer: {
//         static: path.resolve(__dirname, 'dist'),
//         port: 3000,
//         hot: true,
//         liveReload: true,
//         allowedHosts: 'all',
//         host: '0.0.0.0',
//         watchFiles: ['src/**/*'],
//         headers: {
//           'Access-Control-Allow-Origin': '*',
//           'Cache-Control': 'no-store',
//       },
//       setupMiddlewares: (middlewares, devServer) => {
//         devServer.app.use((req, res, next) => {
//           res.setHeader('Cache-Control', 'no-store');
//           next();
//         });
//         return middlewares;
//       },
//     },
//     ignoreWarnings: [{ module: /sass\.dart\.js/ }],
//     devtool: isProduction ? false : 'source-map',
//   };
// };









const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
// const { PurgeCSSPlugin } = require('purgecss-webpack-plugin');
const PATHS = { src: path.join(__dirname, 'src') };



module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';
  return {
  	resolve: {
  	  fullySpecified: false
  	},

    mode: isProduction ? 'production' : 'development',
   entry: {
      main: './src/main.js',
    },
    output: {
      filename: '[name].js', 
    //  chunkFilename: '[name].[contenthash].js',
      path: path.resolve(__dirname, 'dist'),
      clean: true,
    },

    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: { loader: 'babel-loader', options: { presets: ['@babel/preset-env'] } },
        },
        {
          test: /\.css$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
          ],
        },
        {
          test: /\.less$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
     // {
     //     loader: 'postcss-loader',
     //     options: {
     //       postcssOptions: {
     //         plugins: [
     //           require('postcss-merge-longhand')(),
     //           require('postcss-merge-rules')(),
     //           require('postcss-discard-duplicates')(),
     //         ],
     //       },
     //     },
     //   },
            'less-loader',
          ],
        },
        {
          test: /\.(woff(2)?|eot|ttf|otf|svg)$/,
          type: 'asset/resource',
          generator: { filename: 'fonts/[name][ext]' },
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: './src/index.html',
        filename: 'index.html',
        inject: 'body',
        scriptLoading: 'defer',
      }),
      new CopyWebpackPlugin({
        patterns: [
      // { from: 'src/img', to: 'img', noErrorOnMissing: true },
        { from: 'src/css', to: 'css', noErrorOnMissing: true },
         { from: 'src/js', to: 'js', noErrorOnMissing: true },
         { from: 'src/fonts', to: 'fonts', noErrorOnMissing: true },
         // { from: 'gulpfile.js', to: '', noErrorOnMissing: true }, // <- копируем из корня
         // { from: 'mob.js', to: '', noErrorOnMissing: true }       // <- копируем из корня
        ],
      }),
      new webpack.SourceMapDevToolPlugin({
          filename: '[file].map',
          include: ['main.js'],
      }),
      new MiniCssExtractPlugin({filename: 'css/[name].css'}),
    ],
    optimization: {
      minimize: isProduction,
      minimizer: isProduction
        ? [
             '...', // Terser для JS
            new CssMinimizerPlugin({
              minimizerOptions: {
                preset: ['default', { discardComments: { removeAll: true } }],
              },
            }),
          ]
        : [],
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          default: false,
          vendors: false,
          styles: {
            name: 'style',
            type: 'css/mini-extract',
            chunks: 'all',
            enforce: true,
          },
        },
      },
      // splitChunks: {
      //   chunks: 'all',
      //   cacheGroups: {
      //     default: false,
      //     vendors: false,
      //     styles: false, // отключаем сборку CSS
      //   },
      // },
      runtimeChunk: false,
    },
    // devServer: {
    //   static: path.resolve(__dirname, 'dist'),
    //   port: 3000,
    //   hot: true,          // HMR
    //   liveReload: true,  // отключаем полную перезагрузку страницы
    //   allowedHosts: 'all',
    //   host: '0.0.0.0',
    //   client: {
    //       overlay: false // ошибки не показываются на экране
    //   },
    //   watchFiles: {
    //      paths: ['src/**/*'], // 🔑 следим только за html
    //      options: {
    //        usePolling: true,
    //      },
    //   },
    //   headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' },
    // },
    devServer: {
      port: 3000,
      hot: true,          // HMR
      liveReload: true,  // отключаем полную перезагрузку страницы
      allowedHosts: 'all',
       host: '0.0.0.0',
      watchFiles: {
         paths: ['src/**/*.html'], // 🔑 следим только за html
         options: {
           usePolling: true,
         },
      },
      client: {
          overlay: false // отключает всплывающие ошибки на странице
        },
      compress: true,
      static: {
          directory: path.join(__dirname, 'dist'),
          publicPath: '/'
        },
      headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' },
      setupMiddlewares: (middlewares, devServer) => {
        devServer.app.use((req, res, next) => {
          res.setHeader('Cache-Control', 'no-store');
          next();
        });
        return middlewares;
      },
    },
    ignoreWarnings: [{ module: /sass\.dart\.js/ }],
    devtool: false,
  };
};
