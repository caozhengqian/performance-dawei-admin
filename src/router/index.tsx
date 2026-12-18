import { createBrowserRouter, Navigate } from 'react-router-dom';
import NotFound from '../views/NotFound';
import NotFound403 from '../views/403';
import Login from '../views/login';
import Layout from '../layout';
import AuthLoader from './AuthLoader';
import Welcome from '../views/welcome';
import Dashboard from '../views/dashboard';
import UserList from '../views/user';
import Depth from '../views/dept';
import Menu from '../views/menu';
import Role from '../views/role';
export const router = [
    {
        id: 'layout',
        element: <Layout />,
        loader: AuthLoader,
        children: [
            {
                path: '/welcome',
                element: <Welcome />,
            },
            {
                path: '/dashboard',
                element: <Dashboard />,
            },
            {
                path: '/userList',
                element: <UserList />,
                meta: {
                    auth: true,
                },
            },
            {
                path: '/deptList',
                element: <Depth />,
                meta: {
                    requireAuth: true,
                    auth: true,
                },
            },
            {
                path: '/menuList',
                element: <Menu />,
            },
            {
                path: '/roleList',
                element: <Role />,
            },
        ],
    },
    { path: '/', element: <Navigate to="/welcome" /> },
    { path: '/login', element: <Login /> },
    { path: '/403', element: <NotFound403 /> },
    { path: '*', element: <NotFound /> },
];
export default createBrowserRouter(router);
