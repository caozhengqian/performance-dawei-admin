import { useStore } from '../store';

// 全局监听 antd Button 点击，记录用户点击行为
export function initClickTracking() {
    document.addEventListener(
        'click',
        (e) => {
            const target = e.target as HTMLElement | null;
            const btn = target?.closest?.('.ant-btn');
            if (!btn) return;
            const label =
                (btn.textContent ?? '').trim() ||
                btn.getAttribute('aria-label') ||
                '按钮';
            // 当前所在路由（hash 路由，形如 #/dashboard），用于按路由归类点击
            const route = window.location.hash.replace(/^#/, '') || '/';
            useStore.getState().recordBehavior('click', label, route);
        },
        true // 捕获阶段，避免部分组件阻止冒泡导致漏记
    );
}
