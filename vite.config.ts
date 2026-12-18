import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import type { ConfigEnv } from 'vite';
import Inspect from 'vite-plugin-inspect';
import { visualizer } from 'rollup-plugin-visualizer';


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
            visualizer({
                open: true,
            }),
        ],
    };
});
