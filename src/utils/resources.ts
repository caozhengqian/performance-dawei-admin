import { useStore } from '../store';

// 当前所在路由（hash 路由，形如 #/dashboard）
function currentRoute(): string {
    return window.location.hash.replace(/^#/, '') || '/';
}

// 资源网络传输耗时：请求发出到收到完整响应的时间（毫秒）
function getDuration(e: PerformanceResourceTiming): number {
    if (e.responseEnd <= 0) return 0;
    const start = e.requestStart > 0 ? e.requestStart : e.fetchStart;
    return Math.max(0, Math.round(e.responseEnd - start));
}

// 资源传输大小：网络实际传输的字节（含响应头 + 压缩后 body）
function getSize(e: PerformanceResourceTiming): number {
    return e.transferSize || e.encodedBodySize || 0;
}

// 持续监听 resource 条目，把每个新加载资源的 name / 传输耗时 / 传输大小 记到当前路由下
export function initResourceTracking() {
    if (typeof PerformanceObserver === 'undefined') return;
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
    observer.observe({ type: 'resource', buffered: false });
}
