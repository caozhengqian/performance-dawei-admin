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

// 路由跳转时加载的资源（name / initiatorType / 传输耗时 / 传输大小）
export interface ResourceInfo {
    name: string;
    initiatorType: string;
    duration: number; // 网络传输耗时（毫秒）
    size: number; // 传输大小（字节）
}

export interface ResourceRecord extends ResourceInfo {
    id: number;
    route: string;
    time: number;
}

let behaviorId = 0;
let resourceId = 0;

export const useStore = create<{
    collapsed: boolean;
    userInfo: IUser;
    currentMenu: string;
    isDark: boolean;
    errorStack: ErrorStack | null;
    vitals: Vitals;
    behaviors: BehaviorEvent[];
    resources: ResourceRecord[];
    updateTheme: (isDark: boolean) => void;
    updateCollapsed: () => void;
    updateUserInfo: (userInfo: IUser) => void;
    setCurrentMenu: (menu: string) => void;
    updateErrorStack: (errorStack: ErrorStack) => void;
    updateVital: (metric: VitalMetric) => void;
    recordBehavior: (type: BehaviorEvent['type'], label: string, route: string) => void;
    recordResource: (route: string, info: ResourceInfo) => void;
}>((set) => ({
    collapsed: false,
    isDark: false,
    errorStack: null,
    vitals: {},
    behaviors: [],
    resources: [],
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
    recordResource: (route, info) =>
        set((state) => ({
            resources: [
                ...state.resources,
                { id: ++resourceId, route, ...info, time: Date.now() },
            ].slice(-200),
        })),
}));
