import { Descriptions, Card, Button } from 'antd';
import { lazy, Suspense, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api';
import { useStore } from '../../store';
import { formateState } from '../../utils';

// 使用 React.lazy 懒加载图表组件（echarts 相关代码被打进独立 chunk，按需加载）
const LazyChart = lazy(() => import('./Chart'));

const chartFallback = <div className="h-[400px] flex items-center justify-center text-gray-400">加载中...</div>;

export default function Dashboard() {
    const userInfo = useStore((state) => state.userInfo);

    // 数据统计卡片
    const { data: report } = useQuery({
        queryKey: ['reportData'],
        queryFn: () => api.getReportData(),
    });

    // 折线图
    const { data: lineData, refetch: refetchLine } = useQuery({
        queryKey: ['lineData'],
        queryFn: () => api.getLineData(),
    });

    // 饼图
    const { data: pieCityData, refetch: refetchPieCity } = useQuery({
        queryKey: ['pieCityData'],
        queryFn: () => api.getPieCityData(),
    });
    const { data: pieAgeData, refetch: refetchPieAge } = useQuery({
        queryKey: ['pieAgeData'],
        queryFn: () => api.getPieAgeData(),
    });

    // 雷达图
    const { data: radarData, refetch: refetchRadar } = useQuery({
        queryKey: ['radarData'],
        queryFn: () => api.getRadarData(),
    });

    // 由原始数据派生 echarts option
    const lineOption = useMemo(() => {
        if (!lineData) return undefined;
        return {
            tooltip: {
                trigger: 'axis',
            },
            legend: {
                data: ['收入', '支出'],
            },
            grid: {
                left: 50,
                right: 50,
                bottom: 20,
            },
            xAxis: {
                data: lineData.label,
            },
            yAxis: {
                type: 'value',
            },
            series: [
                {
                    name: '订单',
                    data: lineData.order,
                    type: 'line',
                },
                {
                    name: '流水',
                    data: lineData.money,
                    type: 'line',
                },
            ],
        };
    }, [lineData]);

    const pieOption1 = useMemo(() => {
        if (!pieCityData) return undefined;
        return {
            title: {
                text: '前端top分布',
                left: 'center',
            },
            tooltip: {
                trigger: 'item',
            },
            legend: {
                orient: 'vertical',
                left: 'left',
            },
            series: [
                {
                    name: '城市分布',
                    type: 'pie',
                    radius: '50%',
                    data: pieCityData,
                },
            ],
        };
    }, [pieCityData]);

    const pieOption2 = useMemo(() => {
        if (!pieAgeData) return undefined;
        return {
            title: {
                text: '后端top分布',
                left: 'center',
            },
            tooltip: {
                trigger: 'item',
            },
            legend: {
                orient: 'vertical',
                left: 'left',
            },
            series: [
                {
                    name: '年龄分布',
                    type: 'pie',
                    radius: [50, 180],
                    roseType: 'area',
                    data: pieAgeData,
                },
            ],
        };
    }, [pieAgeData]);

    const radarOption = useMemo(() => {
        if (!radarData) return undefined;
        return {
            legend: {
                data: ['程序员技术分析模型'],
            },
            radar: {
                indicator: radarData.indicator,
            },
            series: [
                {
                    name: '模型诊断',
                    type: 'radar',
                    data: radarData.data,
                },
            ],
        };
    }, [radarData]);

    // 按钮的刷新（强制重新请求接口）
    const renderLineChart = () => {
        refetchLine();
    };
    const renderPieChart = () => {
        refetchPieCity();
        refetchPieAge();
    };
    const renderRadarChart = () => {
        refetchRadar();
    };

    return (
        <div className="p-5 bg-[var(--dark-bg-color)]">
            <div className="flex items-center">
                <img src={userInfo.userImg} className="w-20 h-20 rounded-full mr-[25px]" />
                <Descriptions title="用户信息">
                    <Descriptions.Item label="用户ID">{userInfo.userId}</Descriptions.Item>
                    <Descriptions.Item label="邮箱">{userInfo.userEmail}</Descriptions.Item>
                    <Descriptions.Item label="状态">{formateState(userInfo.state)}</Descriptions.Item>
                    <Descriptions.Item label="手机号">{userInfo.mobile}</Descriptions.Item>
                    <Descriptions.Item label="岗位">{userInfo.job}</Descriptions.Item>
                    <Descriptions.Item label="部门">{userInfo.deptName}</Descriptions.Item>
                </Descriptions>
            </div>
            <div className="flex">
                <div className="flex-1 p-2.5 mr-5 rounded-[5px] text-[var(--dark-color)] text-sm bg-[#2f54eb]">
                    <div className="leading-[1.5] text-center mb-[30px]">提交代码行数</div>
                    <div className="text-center text-2xl">{report?.codeLine}行</div>
                </div>
                <div className="flex-1 p-2.5 mr-5 rounded-[5px] text-[var(--dark-color)] text-sm bg-[#722ed1]">
                    <div className="leading-[1.5] text-center mb-[30px]">工资</div>
                    <div className="text-center text-2xl">{report?.salary}元</div>
                </div>
                <div className="flex-1 p-2.5 mr-5 rounded-[5px] text-[var(--dark-color)] text-sm bg-[#52c41a]">
                    <div className="leading-[1.5] text-center mb-[30px]">完成需求</div>
                    <div className="text-center text-2xl">{report?.icafeCount}卡片</div>
                </div>
                <div className="flex-1 p-2.5 mr-5 rounded-[5px] text-[var(--dark-color)] text-sm bg-[#f759ab]">
                    <div className="leading-[1.5] text-center mb-[30px]">项目数量</div>
                    <div className="text-center text-2xl">{report?.projectNum}个</div>
                </div>
            </div>
            <div className="mt-[50px]">
                <Card
                    title="消费流水"
                    extra={
                        <Button type="primary" onClick={renderLineChart}>
                            刷新
                        </Button>
                    }
                >
                    <Suspense fallback={chartFallback}>
                        <LazyChart option={lineOption} className="h-[400px]" />
                    </Suspense>
                </Card>
            </div>
            <div className="mt-[50px]">
                <Card
                    title="程序员top6"
                    extra={
                        <Button type="primary" onClick={renderPieChart}>
                            刷新
                        </Button>
                    }
                >
                    <Suspense fallback={chartFallback}>
                        <div className="flex">
                            <LazyChart option={pieOption1} className="h-[400px] flex-1" />
                            <LazyChart option={pieOption2} className="h-[400px] flex-1" />
                        </div>
                    </Suspense>
                </Card>
            </div>
            <div className="mt-[50px]">
                <Card
                    title="技能雷达图"
                    extra={
                        <Button type="primary" onClick={renderRadarChart}>
                            刷新
                        </Button>
                    }
                >
                    <Suspense fallback={chartFallback}>
                        <LazyChart option={radarOption} className="h-[400px]" />
                    </Suspense>
                </Card>
            </div>
        </div>
    );
}
