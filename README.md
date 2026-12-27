## 17-资源加载明细
```ts
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            const e = entry as PerformanceResourceTiming;
            // 跳过 data:/blob: 等非网络资源，减少噪音
            if (e.name.startsWith('data:') || e.name.startsWith('blob:')) continue;
            useStore.getState().recordResource(currentRoute(), {
                name: e.name,
                initiatorType: e.initiatorType,
                duration: getDuration(e),
                size: getSize(e),
            });
        }
    });
```

## 打包体积对比：
1. 10-本地数据库indexdb
   dist/registerSW.js                         0.13 kB
   dist/manifest.webmanifest                  0.30 kB
   dist/index.html                            2.12 kB │ gzip:   0.78 kB
   dist/.vite/manifest.json                   3.13 kB │ gzip:   0.63 kB
   dist/img/welcome-bg-T5TIki0I.png          33.32 kB
   dist/assets/es-module-shims-Dfxi4Soa.js   63.87 kB
   dist/css/index-D73foJI9.css               12.92 kB │ gzip:   3.40 kB
   dist/js/roleApi-BPF9Bthg.js                0.35 kB │ gzip:   0.18 kB
   dist/js/Chart-BlEwUniH.js                  0.46 kB │ gzip:   0.29 kB
   dist/js/welcome-QENayAJV.js                0.74 kB │ gzip:   0.46 kB
   dist/js/dept-CZGXHkHr.js                   3.73 kB │ gzip:   1.58 kB
   dist/js/role-hfLKcRTR.js                   4.41 kB │ gzip:   1.82 kB
   dist/js/menu-DD8yV5iR.js                   4.99 kB │ gzip:   1.96 kB
   dist/js/user-DsVz4DV9.js                   6.56 kB │ gzip:   2.72 kB
   dist/js/index-C8IeTLBV.js                 16.54 kB │ gzip:   7.32 kB
   dist/js/react-rxAj6x69.js                145.84 kB │ gzip:  46.82 kB
   dist/js/vendor-BCnSKEUm.js               303.80 kB │ gzip: 103.76 kB
   dist/js/echarts-WN0NU9C5.js              544.87 kB │ gzip: 184.56 kB
   dist/js/antd-B8Kdq_n8.js                 886.22 kB │ gzip: 278.62 kB
2. 09-本地缓存service-worker
   dist/registerSW.js                         0.13 kB
   dist/manifest.webmanifest                  0.30 kB
   dist/index.html                            2.12 kB │ gzip:   0.78 kB
   dist/.vite/manifest.json                   3.13 kB │ gzip:   0.63 kB
   dist/img/welcome-bg-T5TIki0I.png          33.32 kB
   dist/assets/es-module-shims-Dfxi4Soa.js   63.87 kB
   dist/css/index-D73foJI9.css               12.92 kB │ gzip:   3.40 kB
   dist/js/roleApi-BPF9Bthg.js                0.35 kB │ gzip:   0.18 kB
   dist/js/Chart-BlEwUniH.js                  0.46 kB │ gzip:   0.29 kB
   dist/js/welcome-QENayAJV.js                0.74 kB │ gzip:   0.46 kB
   dist/js/dept-BXplfHyA.js                   3.73 kB │ gzip:   1.58 kB
   dist/js/role-uUpqWXh4.js                   4.41 kB │ gzip:   1.82 kB
   dist/js/menu-5X66mbL8.js                   4.99 kB │ gzip:   1.96 kB
   dist/js/user-CvpEA1VA.js                   6.56 kB │ gzip:   2.73 kB
   dist/js/index-C2RbXezI.js                 15.92 kB │ gzip:   7.02 kB
   dist/js/react-rxAj6x69.js                145.84 kB │ gzip:  46.82 kB
   dist/js/vendor-wjIHFILJ.js               201.96 kB │ gzip:  70.53 kB
   dist/js/echarts-WN0NU9C5.js              544.87 kB │ gzip: 184.56 kB
   dist/js/antd-B8Kdq_n8.js                 886.22 kB │ gzip: 278.62 kB
3. 07-css初始化->去重->打包->postcss->压缩
   dist/index.html                            2.00 kB │ gzip:   0.72 kB
   dist/.vite/manifest.json                   2.99 kB │ gzip:   0.60 kB
   dist/img/welcome-bg-T5TIki0I.png          33.32 kB
   dist/assets/es-module-shims-Dfxi4Soa.js   63.87 kB
   dist/css/index-DGk6cThG.css               12.83 kB │ gzip:   3.36 kB
   dist/js/roleApi-BPF9Bthg.js                0.35 kB │ gzip:   0.18 kB
   dist/js/welcome-QENayAJV.js                0.74 kB │ gzip:   0.46 kB
   dist/js/dept-CkMajFqj.js                   3.76 kB │ gzip:   1.60 kB
   dist/js/role-Duxa6F7c.js                   4.44 kB │ gzip:   1.84 kB
   dist/js/menu-Cu2ziGU1.js                   5.02 kB │ gzip:   1.98 kB
   dist/js/user-DW13p6NL.js                   6.59 kB │ gzip:   2.75 kB
   dist/js/index-B0pYcGkF.js                 15.96 kB │ gzip:   7.12 kB
   dist/js/react-rxAj6x69.js                145.84 kB │ gzip:  46.82 kB
   dist/js/vendor-wjIHFILJ.js               201.96 kB │ gzip:  70.53 kB
   dist/js/echarts-WN0NU9C5.js              544.87 kB │ gzip: 184.56 kB
   dist/js/antd-B8Kdq_n8.js                 886.22 kB │ gzip: 278.62 kB
4. 03-实现预加载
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
5. 02-按照路由分包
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
6. 01-安装包体积工具visualizer和inspect
   dist/index.html                     0.47 kB │ gzip:   0.30 kB
   dist/assets/index-pqlX3Rfe.css      3.43 kB │ gzip:   1.02 kB
   dist/assets/index-AGV3wYKR.js   2,623.12 kB │ gzip: 778.30 kB
