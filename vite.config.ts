import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import type { ConfigEnv } from 'vite';
import Inspect from 'vite-plugin-inspect';
import { VitePWA } from 'vite-plugin-pwa';
import { visualizer } from 'rollup-plugin-visualizer';
import customPreloadPlugin from 'vite-plugin-custom-preload'
import {staticFilehashPlugin} from 'vite-plugin-static-filehash'
import viteCompression from 'vite-plugin-compression'
export default defineConfig(({ mode }: ConfigEnv) => {
    const root = process.cwd();
    const env = loadEnv(mode, root);
    console.log(env);
    return {
        // base:'./',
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
            tailwindcss(),
            Inspect(),
            react(),
            VitePWA({
                registerType: 'autoUpdate',
                injectRegister: 'auto',
                includeManifestIcons: false,
                manifest: {
                    name: 'Performance Dawei Admin',
                    short_name: 'Dawei Admin',
                    description: '企业中台通用后台管理系统',
                    theme_color: '#1677ff',
                    background_color: '#ffffff',
                    display: 'standalone',
                    icons: [
                        {
                            src: 'favicon.svg',
                            sizes: 'any',
                            type: 'image/svg+xml',
                        },
                    ],
                },
                workbox: {
                    // 预缓存 antd chunk 和 index.html；其它包（react / vendor / echarts 等）不缓存
                    globPatterns: ['index.html', 'js/antd-*.js'],
                },
            }),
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
            viteCompression({
                // 使用 brotli 压缩，产物后缀 .br
                algorithm: 'brotliCompress',
                ext: '.br',
                // 只压缩 js 文件
                filter: /\.(js)$/i,
                // 超过 10KB 才压缩，避免小文件压缩反而更大
                threshold: 10240,
                // 压缩完成保留原始文件（默认即 true），由 nginx/服务器按需返回 .br
                deleteOriginFile: false,
            }),
        ],

        build: {
            manifest: true,
            sourcemap:true,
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
