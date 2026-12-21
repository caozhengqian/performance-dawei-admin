import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
const { Sider } = Layout;
import api from '../api/index';
import { useQuery } from '@tanstack/react-query';
import NavHeader from './header';
import Footer from './footer';
import SiberMenu from './menu';
import { useStore } from '../store';
import { useEffect } from 'react';
export default function LayoutCon() {
    const { collapsed, updateUserInfo } = useStore();

    const { data } = useQuery({
        queryKey: ['userInfo'],
        queryFn: () => api.getUserInfo(),
    });
    useEffect(() => {
        if (data) {
            updateUserInfo(data);
        }
    }, [data]);
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed}>
                <SiberMenu />
            </Sider>
            <Layout>
                <NavHeader />
                <div className="bg-[var(--dark-home-bg-color)] p-5 overflow-auto h-[calc(100vh-90px)]">
                    <div className="min-h-[calc(100vh-200px)]">
                        <Outlet />
                    </div>
                    <Footer></Footer>
                </div>
            </Layout>
        </Layout>
    );
}
