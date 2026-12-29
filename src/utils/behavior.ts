import { Modal, message } from 'antd';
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

// 流程守卫配置：三个按钮关联，最后一个为“提交流程”
export interface FlowGuardConfig {
    /** 流程容器选择器，只监听该容器内的按钮 */
    container: string;
    /** 按顺序点击的按钮文案，最后一个为“提交流程” */
    flow: string[];
    /** 跳过前置步骤直接点“提交流程”时弹出的提示文案 */
    alertMessage: string;
    /** 正常按顺序走完流程后的回调 */
    onComplete?: () => void;
}

// 默认配置：需按“流程一 -> 流程二 -> 提交流程”的顺序点击
const defaultFlowGuardConfig: FlowGuardConfig = {
    container: '[data-flow-guard]',
    flow: ['流程一', '流程二', '提交流程'],
    alertMessage: '你是AI，已取消“提交流程”！',
    onComplete: () => message.success('流程提交成功'),
};

/**
 * 防御 AI 脚本的流程守卫：
 * 全局监听点击并记录按钮顺序，若跳过前置步骤直接点“提交流程”，
 * 判定为 AI，弹出提示并取消提交。
 */
export function initFlowGuard(config: FlowGuardConfig = defaultFlowGuardConfig) {
    let progress = 0;
    document.addEventListener(
        'click',
        (e) => {
            const target = e.target as HTMLElement | null;
            const container = target?.closest?.(config.container);
            if (!container) return;
            const btn = target?.closest?.('.ant-btn');
            if (!btn) return;
            const label = (btn.textContent ?? '').trim();
            const idx = config.flow.indexOf(label);
            if (idx === -1) return;

            // 最后一个为“提交流程”
            if (idx === config.flow.length - 1) {
                if (progress === config.flow.length - 1) {
                    // 已按顺序走完前置步骤，正常提交
                    progress = 0;
                    config.onComplete?.();
                } else {
                    // 跳过前置步骤直接提交 => 判定为 AI，弹窗并取消
                    progress = 0;
                    Modal.warning({
                        title: 'AI 检测提示',
                        content: config.alertMessage,
                    });
                }
                return;
            }

            // 前置步骤：必须按顺序点击
            if (idx === progress) {
                progress += 1;
            } else {
                progress = 0; // 顺序不对，从头开始
            }
        },
        true // 捕获阶段，避免部分组件阻止冒泡导致漏记
    );
}
