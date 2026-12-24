import { create } from 'zustand';
import { IUser } from '../types/api';
import type { StackFrame } from 'error-stack-parser';
export const useStore = create<{
    collapsed: boolean;
    userInfo: IUser;
    currentMenu: string;
    isDark: boolean;
    errorStack: StackFrame[];
    updateTheme: (isDark: boolean) => void;
    updateCollapsed: () => void;
    updateUserInfo: (userInfo: IUser) => void;
    setCurrentMenu: (menu: string) => void;
    updateErrorStack: (errorStack: StackFrame[]) => void;
}>((set) => ({
    collapsed: false,
    isDark: false,
    errorStack: [],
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
