## 06-按需引入antd
1. 查看每一个文件或者全局按需引入
2. 优化前：dist/js/antd-B8Kdq_n8.js  886.22 kB │ gzip: 278.62 kB
3. 优化icons，没有变小
   1. dist/js/icons-D3bvSWEv.js     31.48 kB │ gzip:   9.57 kB
   2. dist/js/antd-BAVE_HcT.js     855.28 kB │ gzip: 266.52 kB
## 打包体积对比：
1. 03-实现预加载
   dist/index.html                  0.94 kB │ gzip:   0.43 kB
   dist/.vite/manifest.json         2.73 kB │ gzip:   0.52 kB
   dist/css/welcome-BxuPrnlb.css    0.65 kB │ gzip:   0.32 kB
   dist/css/index-DHUTYgfI.css      2.80 kB │ gzip:   0.88 kB
   dist/js/roleApi-DFSpNT-U.js      0.37 kB │ gzip:   0.19 kB
   dist/js/welcome-7CS6EclP.js      0.59 kB │ gzip:   0.36 kB
   dist/js/dept-Dwjih4fb.js         3.63 kB │ gzip:   1.55 kB
   dist/js/role-C769iJsq.js         4.35 kB │ gzip:   1.82 kB
   dist/js/menu-DXKvF_em.js         4.89 kB │ gzip:   1.93 kB
   dist/js/user-CylGZmGT.js         6.53 kB │ gzip:   2.73 kB
   dist/js/index-CviVTc1o.js       13.84 kB │ gzip:   5.39 kB
   dist/js/react-rxAj6x69.js      145.84 kB │ gzip:  46.82 kB
   dist/js/vendor-0RC_aeMt.js     201.99 kB │ gzip:  70.55 kB
   dist/js/echarts-WN0NU9C5.js    544.87 kB │ gzip: 184.56 kB
   dist/js/antd-vExCRLac.js       886.25 kB │ gzip: 278.64 kB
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
3. 01-安装包体积工具visualizer和inspect
   dist/index.html                     0.47 kB │ gzip:   0.30 kB
   dist/assets/index-pqlX3Rfe.css      3.43 kB │ gzip:   1.02 kB
   dist/assets/index-AGV3wYKR.js   2,623.12 kB │ gzip: 778.30 kB
