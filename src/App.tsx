import { RouterProvider } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './api/queryClient';
import router from './router';
import { useStore } from './store';
function App() {
    const isDark = useStore((state) => state.isDark);
    return (
        <QueryClientProvider client={queryClient}>
            <ConfigProvider
                theme={{
                    token: {
                        colorPrimary: '#1677ff',
                    },
                    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
                }}
            >
                <RouterProvider router={router} />;
            </ConfigProvider>
            {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
        </QueryClientProvider>
    );
}
export default App;
