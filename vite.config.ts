import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import type { ConfigEnv } from 'vite';
import Inspect from 'vite-plugin-inspect';
import { visualizer } from 'rollup-plugin-visualizer';
import customPreloadPlugin from 'vite-plugin-custom-preload'
import {staticFilehashPlugin} from 'vite-plugin-static-filehash' 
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
            staticFilehashPlugin(),
            visualizer({
                open: true,
            }),
            customPreloadPlugin({
                shouldPreload: (chunk) => {
                    // 只对 user / role / dept 三个懒加载路由的 chunk 注入 prefetch
                    if (chunk.type === 'chunk' && ['user', 'role', 'dept'].includes(chunk.name)) {
                        return true;
                    }
                    return false;
                },
                rel: 'prefetch', // 指定为 prefetch
                position: 'head', // 插入到 <head> 中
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
                        // @ant-design/icons 及图标 svg 数据单独分包：体积稳定、更新不频繁，独立缓存
                        if (id.includes('/@ant-design/icons')) {
                            return 'icons';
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
