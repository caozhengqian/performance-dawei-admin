import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // 2 分钟缓存：2 分钟内数据视为新鲜，不重新请求
            staleTime: 2 * 60 * 1000,
            // 5 分钟后回收不活跃的缓存
            gcTime: 5 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});
