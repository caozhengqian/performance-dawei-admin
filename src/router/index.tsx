import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from '../layout';
import AuthLoader from './AuthLoader';
import Dashboard from '../views/dashboard';

export const router = [
    {
        id: 'layout',
        element: <Layout />,
        loader: AuthLoader,
        children: [
            {
                path: '/welcome',
                lazy: async () => ({ Component: (await import('../views/welcome')).default }),
            },
            {
                path: '/dashboard',
                element: <Dashboard />,
            },
            {
                path: '/userList',
                lazy: async () => ({ Component: (await import('../views/user')).default }),
                meta: {
                    auth: true,
                },
            },
            {
                path: '/deptList',
                lazy: async () => ({ Component: (await import('../views/dept')).default }),
                meta: {
                    requireAuth: true,
                    auth: true,
                },
            },
            {
                path: '/menuList',
                lazy: async () => ({ Component: (await import('../views/menu')).default }),
            },
            {
                path: '/roleList',
                lazy: async () => ({ Component: (await import('../views/role')).default }),
            },
        ],
    },
    { path: '/', element: <Navigate to="/dashboard" /> },
    { path: '/login', lazy: async () => ({ Component: (await import('../views/login')).default }) },
    { path: '/403', lazy: async () => ({ Component: (await import('../views/403')).default }) },
    { path: '*', lazy: async () => ({ Component: (await import('../views/NotFound')).default }) },
];
export default createBrowserRouter(router);
