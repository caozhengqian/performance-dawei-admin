import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import type { ConfigEnv } from 'vite';
import Inspect from 'vite-plugin-inspect';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';
import fs from 'fs';
const preloadPaths = ['src/views/user/index.tsx', 'src/views/role/index.tsx', 'src/views/dept/index.tsx'];
const prefetchUrls: string[] = [];
function prefetchUrlsPush() {
    const manifestPath = path.resolve('', 'dist/.vite/manifest.json');
    if (fs.existsSync(manifestPath)) {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
        preloadPaths.forEach((item) => {
            const itemPath = manifest[item].file;
            if (itemPath) {
                prefetchUrls.push('/' + itemPath);
            }
        });
    }
}
prefetchUrlsPush();
export const PrefetchLayzPlugins = (path: string[] = []) => {
    return {
        name: 'vite-plugin-prefetch-lazy',
        transformIndexHtml(html: string) {
            if (!path.length) return;
            let prefetchstr = '';
            path.forEach((item) => {
                prefetchstr += `<link rel="prefetch" href="${item}" as="script">\n`;
            });
            return html.replace('</head>', prefetchstr + '</head>');
        },
    };
};
export default defineConfig(({ mode }: ConfigEnv) => {
    const root = process.cwd();
    const env = loadEnv(mode, root);
    console.log(env);
    return {
        server: {
            proxy: {
                '/api': {
                    target: 'https://apifoxmock.com/m1/4599451-4249023-default',
                    changeOrigin: true,
                    // rewrite: (path) => path.replace(/^\/api/, ''),
                },
            },
        },
    
        plugins: [
            Inspect(),
            react(),
            PrefetchLayzPlugins(prefetchUrls),
            visualizer({
                open: true,
            }),
        ],

        build: {
            manifest: true,
            rollupOptions: {
                output: {
                    // 产物目录归类：js 入 js/，css 入 css/，图片入 img/
                    entryFileNames: 'js/[name]-[hash].js',
                    chunkFileNames: 'js/[name]-[hash].js',
                    assetFileNames(assetInfo) {
                        const name = assetInfo.names[0] || '';
                        const ext = name.split('.').pop()?.toLowerCase();
                        if (ext === 'css') {
                            return 'css/[name]-[hash][extname]';
                        }
                        if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'ico', 'avif', 'bmp'].includes(ext)) {
                            return 'img/[name]-[hash][extname]';
                        }
                        return 'assets/[name]-[hash][extname]';
                    },
                    // 按第三方库拆分 vendor chunk，配合路由懒加载实现按路由分包
                    manualChunks(id: string) {
                        if (!id.includes('node_modules')) {
                            return undefined;
                        }
                        // echarts 及其渲染依赖 zrender
                        if (id.includes('/echarts/') || id.includes('/zrender/')) {
                            return 'echarts';
                        }
                        // antd 生态：antd、@ant-design/*、rc-* 组件、@rc-component/*、dayjs
                        if (
                            id.includes('/antd/') ||
                            id.includes('/@ant-design/') ||
                            id.includes('/rc-') ||
                            id.includes('/@rc-component/') ||
                            id.includes('/dayjs/')
                        ) {
                            return 'antd';
                        }
                        // react 运行时及其依赖，保证该 chunk 自包含，避免循环依赖
                        if (
                            id.includes('/react/') ||
                            id.includes('/react-dom/') ||
                            id.includes('/react-is/') ||
                            id.includes('/scheduler/') ||
                            id.includes('/object-assign/') ||
                            id.includes('/loose-envify/') ||
                            id.includes('/js-tokens/') ||
                            id.includes('/use-sync-external-store/')
                        ) {
                            return 'react';
                        }
                        return 'vendor';
                    },
                },
            },
        },
    };
});
