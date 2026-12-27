import { create } from 'zustand';
import { IUser } from '../types/api';
import type { StackFrame } from 'error-stack-parser';
import type { eventWithTime } from '@rrweb/types';

export interface ErrorStack {
    stackFormat: StackFrame[];
    message: string;
    name: string;
    stack: string;
    rrwebEvents: eventWithTime[];
}

// Web Vitals 指标（FCP / LCP / INP / CLS）
export interface VitalMetric {
    name: 'FCP' | 'LCP' | 'INP' | 'CLS';
    value: number;
    rating: 'good' | 'needs-improvement' | 'poor';
    id: string;
    navigationType?: string;
}

export type Vitals = Partial<Record<VitalMetric['name'], VitalMetric>>;

// 用户行为事件（路由跳转 / antd 按钮点击）
export interface BehaviorEvent {
    id: number;
    type: 'route' | 'click';
    label: string;
    route: string;
    timestamp: number;
}

let behaviorId = 0;

export const useStore = create<{
    collapsed: boolean;
    userInfo: IUser;
    currentMenu: string;
    isDark: boolean;
    errorStack: ErrorStack | null;
    vitals: Vitals;
    behaviors: BehaviorEvent[];
    updateTheme: (isDark: boolean) => void;
    updateCollapsed: () => void;
    updateUserInfo: (userInfo: IUser) => void;
    setCurrentMenu: (menu: string) => void;
    updateErrorStack: (errorStack: ErrorStack) => void;
    updateVital: (metric: VitalMetric) => void;
    recordBehavior: (type: BehaviorEvent['type'], label: string, route: string) => void;
}>((set) => ({
    collapsed: false,
    isDark: false,
    errorStack: null,
    vitals: {},
    behaviors: [],
    userInfo: {
        _id: '',
        userId: 0,
        userName: '',
        userEmail: '',
        deptId: '',
        state: 0,
        mobile: '',
        job: '',
        role: 0,
        roleList: '',
        createId: 0,
        deptName: '',
        userImg: '',
    },
    currentMenu: '/dashboard',
    updateTheme: (isDark) => set({ isDark }),
    setCurrentMenu: (menu: string) => set({ currentMenu: menu }),
    updateUserInfo: (userInfo: IUser) => set({ userInfo }),
    updateCollapsed: () => set((state) => ({ collapsed: !state.collapsed })),
    updateErrorStack: (errorStack) => set({ errorStack }),
    updateVital: (metric) =>
        set((state) => ({ vitals: { ...state.vitals, [metric.name]: metric } })),
    recordBehavior: (type, label, route) =>
        set((state) => ({
            behaviors: [
                ...state.behaviors,
                { id: ++behaviorId, type, label, route, timestamp: Date.now() },
            ].slice(-50),
        })),
}));
