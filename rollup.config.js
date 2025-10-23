/** @type {import('rollup').RollupOptions} */

const babel = require('@rollup/plugin-babel');
const terser = require('@rollup/plugin-terser');
const resolve = require('@rollup/plugin-node-resolve');
const postcss = require('rollup-plugin-postcss');
const postcssLess = require('postcss-less');
const copy = require('rollup-plugin-copy');
const path = require('path');

/* 
ui库方案1 保留 less文件 由应用级编译less
*/

/* 
ui库方案2 使用postcss 编译less导出css直接输出产物
*/

/*
ui库方案3 使用 css-in-js TODO
*/

module.exports = {
	input: 'src/index.ts',
	output: {
		dir: 'dist',
		format: 'esm',
		preserveModules: true,
    preserveModulesRoot: 'src',
	},
  // external: [
	// 	'react',
	// 	'react-dom'
	// ],
  external: (id) => {
    // 保留原有的 react 判断
    const isReactModule = ['react', 'react-dom'].includes(id);
    
    // 新增 .less 文件判断
    const isLessFile = /\.less$/.test(id);
    
    return isReactModule || isLessFile;
  },
	plugins: [
    // postcss({
    //   extract: true,
    //   modules: false,
    //   sourceMap: false,
    //   // inject: false,
    //   // extensions: ['.css', '.less'],
    //   // parser: postcssLess.parse
    // }),
    copy({
      targets: [{
        src: 'src/**/*.less',
        dest: 'dist',
        rename: (name, ext, fullPath) => path.relative('src', fullPath)
      }],
    }),
		resolve({
      extensions: ['.ts', '.js', '.tsx', '.jsx'], 
    }),
		babel({
      babelHelpers: 'bundled', // 将Babel的辅助函数打包进输出文件
      exclude: 'node_modules/**', // 排除node_modules
      extensions: ['.js', '.jsx', '.ts', '.tsx'], // 要处理的文件扩展名
      presets: [
        ['@babel/preset-env', 
					{
						"targets": {
							"browsers": ["last 2 versions", "not dead", "> 0.5%"],
							"node": "current"
						},
						"modules": false
					}
				],
        '@babel/preset-react',
        '@babel/preset-typescript'
      ],
    }),
		terser(),
	]
};
