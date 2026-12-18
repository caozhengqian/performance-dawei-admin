## 02-按照路由拆包
1. 按src/view拆包
2. router/index首页dashboard不懒加载,其他路由懒加载,。
3. 提取react、antd等三方包
4. 将css和js归类到对应的文件夹中

## 打包体积对比：
2. 02-按照路由分包
   dist/index.html                    0.75 kB │ gzip:   0.37 kB
   dist/css/login-CjtZNUeU.css        0.24 kB │ gzip:   0.18 kB
   dist/css/welcome-BxuPrnlb.css      0.65 kB │ gzip:   0.32 kB
   dist/css/index-DAqgOdbz.css        2.54 kB │ gzip:   0.80 kB
   dist/js/403-C9kv4JEl.js            0.35 kB │ gzip:   0.32 kB
   dist/js/NotFound-C9kv4JEl.js       0.35 kB │ gzip:   0.32 kB
   dist/js/roleApi-CAQgHVHv.js        0.37 kB │ gzip:   0.19 kB
   dist/js/welcome-7CS6EclP.js        0.59 kB │ gzip:   0.36 kB
   dist/js/login-B8YTqdkd.js          1.06 kB │ gzip:   0.58 kB
   dist/js/dept-Bn1huiGc.js           3.63 kB │ gzip:   1.55 kB
   dist/js/role-CUayc7Rs.js           4.35 kB │ gzip:   1.82 kB
   dist/js/menu-D9Yq2T7Q.js           4.89 kB │ gzip:   1.93 kB
   dist/js/user-BfFJxOa9.js           6.70 kB │ gzip:   2.81 kB
   dist/js/index-CnItcbp7.js         15.23 kB │ gzip:   5.76 kB
   dist/js/react-rxAj6x69.js        145.84 kB │ gzip:  46.82 kB
   dist/js/vendor-e6ZvvPNv.js       201.83 kB │ gzip:  70.46 kB
   dist/js/echarts-Cnm-8j6J.js      544.87 kB │ gzip: 184.56 kB
   dist/js/antd-CZDY0xb1.js       1,686.08 kB │ gzip: 462.19 kB
1. 01-安装包体积工具visualizer和inspect
   dist/index.html                     0.47 kB │ gzip:   0.30 kB
   dist/assets/index-pqlX3Rfe.css      3.43 kB │ gzip:   1.02 kB
   dist/assets/index-AGV3wYKR.js   2,623.12 kB │ gzip: 778.30 kB
