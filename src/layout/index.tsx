import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
const { Sider } = Layout;
import api from '../api/index';
import NavHeader from './header';
import Footer from './footer';
import SiberMenu from './menu';
import RouteTracker from '../components/RouteTracker';
import { useStore } from '../store';
import { useEffect } from 'react';
export default function LayoutCon() {
    const { collapsed, updateUserInfo } = useStore();

    useEffect(() => {
        getUserInfoData();
    }, []);
    const getUserInfoData = async () => {
        const data = await api.getUserInfo();
        updateUserInfo(data);
    };
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed}>
                <SiberMenu />
            </Sider>
            <Layout>
                <NavHeader />
                <RouteTracker />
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
