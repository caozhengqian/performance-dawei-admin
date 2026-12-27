import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../store';

// 记录路由跳转行为（跳过首次挂载，只记录用户后续的跳转）
export default function RouteTracker() {
    const location = useLocation();
    const isFirst = useRef(true);

    useEffect(() => {
        if (isFirst.current) {
            isFirst.current = false;
            return;
        }
        useStore.getState().recordBehavior('route', location.pathname, location.pathname);
    }, [location.pathname]);

    return null;
}
