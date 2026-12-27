import { onCLS, onFCP, onINP, onLCP } from 'web-vitals';
import type { Metric } from 'web-vitals';
import { useStore, type VitalMetric } from '../store';

// 注册 Web Vitals 采集，将 FCP / LCP / INP / CLS 写入全局 store 供监控页展示
export function initVitals() {
    const report = ({ name, value, rating, id, navigationType }: Metric) => {
        const metric: VitalMetric = {
            name: name as VitalMetric['name'],
            value,
            rating,
            id,
            navigationType,
        };
        useStore.getState().updateVital(metric);
    };

    onFCP(report);
    // LCP 默认只在页面 finalize（首次点击/keydown 或页面隐藏）时才上报，
    // 开启 reportAllChanges 让它在首个 largest-contentful-paint 到达时就立即上报
    onLCP(report, { reportAllChanges: true });
    // CLS 默认只在页面隐藏时才上报（无布局偏移时一直为 0 不触发），
    // 开启 reportAllChanges 让它在 FCP 后就立刻上报初始值，并随偏移实时更新
    onCLS(report, { reportAllChanges: true });
    // INP 会随用户交互不断更新，开启 reportAllChanges 实时刷新
    onINP(report, { reportAllChanges: true });
}
