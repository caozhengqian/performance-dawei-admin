## 打包体积对比：
1. 01安装包体积工具visualizer和inspect
   dist/index.html                     0.47 kB │ gzip:   0.30 kB
   dist/assets/index-pqlX3Rfe.css      3.43 kB │ gzip:   1.02 kB
   dist/assets/index-AGV3wYKR.js   2,623.12 kB │ gzip: 778.30 kB
## 安装包体积工具visualizer和inspect
1. visualizer查看包体积工具
   1. npm 安装` npm i vitrollup-plugin-visualizer --save-dev`
   2. vite.config.js中引用
   3. 执行`npm run build`
2. inspect查看代码与打包后的内容对比
   1. npm 安装` npm i vite-plugin-inspect --save-dev`
   2. 执行`npm run dev`查看控制台的`Inspect`
