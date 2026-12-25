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

export const useStore = create<{
    collapsed: boolean;
    userInfo: IUser;
    currentMenu: string;
    isDark: boolean;
    errorStack: ErrorStack | null;
    updateTheme: (isDark: boolean) => void;
    updateCollapsed: () => void;
    updateUserInfo: (userInfo: IUser) => void;
    setCurrentMenu: (menu: string) => void;
    updateErrorStack: (errorStack: ErrorStack) => void;
}>((set) => ({
    collapsed: false,
    isDark: false,
    errorStack: null,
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
}));
