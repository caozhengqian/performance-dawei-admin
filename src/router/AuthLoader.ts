import api from '../api';
import { queryClient } from '../api/queryClient';
import { getMenuPath } from '../utils';
export default async function AuthLoader() {
    // 用 react-query 缓存权限列表，2 分钟内复用
    const data = await queryClient.fetchQuery({
        queryKey: ['permissionList'],
        queryFn: () => api.getPermissionList(),
    });
    const { menuList } = data;
    const menuPathList = getMenuPath(menuList);
    console.log(menuList, 'menuList');
    // [ '/dashboard', '/dashboard/analysis' ]
    return {
        menuList,
        menuPathList,
        buttonList: data.buttonList,
    };
}
