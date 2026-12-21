import Dexie, { type Table } from 'dexie';

export interface ChartCacheEntry {
    key: string;
    data: unknown;
    updatedAt: number;
}

class DashboardDB extends Dexie {
    chartCache!: Table<ChartCacheEntry, string>;

    constructor() {
        super('dashboard-db');
        this.version(1).stores({
            // key 作为主键，updatedAt 建索引
            chartCache: 'key, updatedAt',
        });
    }
}

export const db = new DashboardDB();

// 缓存优先：先读 IndexedDB，命中直接返回；否则请求接口并写入缓存。force=true 时跳过缓存强制重新请求
export async function getCachedData<T>(key: string, fetcher: () => Promise<T>, force = false): Promise<T> {
    if (!force) {
        const cached = await db.chartCache.get(key);
        if (cached) {
            return cached.data as T;
        }
    }
    const data = await fetcher();
    await db.chartCache.put({ key, data, updatedAt: Date.now() });
    return data;
}
