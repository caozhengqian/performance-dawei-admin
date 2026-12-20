import { Descriptions, Card, Button } from 'antd';
import { useRef, useState, useEffect } from 'react';
import api from '../../api';
import { IReportData } from '../../types/api';
import { useStore } from '../../store';
import { formateState } from '../../utils';
import { useCharts } from '../../hooks/useCharts';
export default function Dashboard() {
    const userInfo = useStore((state) => state.userInfo);

    const [lineRef, lineChart] = useCharts();
    const [pieRef1, pieChart1] = useCharts();
    const [pieRef2, pieChart2] = useCharts();
    const [radarRef, radarEchart] = useCharts();
    const [report, setReport] = useState<IReportData>();
    useEffect(() => {
        getReportData();
    }, []);
    useEffect(() => {
        renderLineChart();
        getPieChart1();
        getPieChart2();
        getRadarData();
    }, [lineChart, pieChart1, pieChart2, radarEchart]);
    // 获取数据统计
    const getReportData = async () => {
        const data = await api.getReportData();
        setReport(data);
    };
    // 获取折线图
    const getLineChart = async () => {
        const data = await api.getLineData();
        if (lineChart) {
            lineChart.setOption({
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
                    data: data.label,
                },
                yAxis: {
                    type: 'value',
                },
                series: [
                    {
                        name: '订单',
                        data: data.order,
                        type: 'line',
                    },
                    {
                        name: '流水',
                        data: data.money,
                        type: 'line',
                    },
                ],
            });
        }
    };
    // 获取饼图
    const getPieChart1 = async () => {
        const data = await api.getPieCityData();
        if (pieChart1) {
            pieChart1?.setOption({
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
                        data,
                    },
                ],
            });
        }
    };
    const getPieChart2 = async () => {
        const data = await api.getPieAgeData();
        pieChart2?.setOption({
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
                    data,
                },
            ],
        });
    };
    // 获取雷达图
    const getRadarData = async () => {
        const data = await api.getRadarData();
        radarEchart?.setOption({
            legend: {
                data: ['程序员技术分析模型'],
            },
            radar: {
                indicator: data.indicator,
            },
            series: [
                {
                    name: '模型诊断',
                    type: 'radar',
                    data: data.data,
                },
            ],
        });
    };
    // 按钮的刷新
    const renderLineChart = () => {
        getLineChart();
    };

    const renderPieChart = () => {
        getPieChart1();
        getPieChart2();
    };
    const renderRadarChart = () => {
        renderLineChart();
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
                    <div ref={lineRef} className="h-[400px]"></div>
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
                    <div className="flex">
                        <div ref={pieRef1} className="h-[400px] flex-1"></div>
                        <div ref={pieRef2} className="h-[400px] flex-1"></div>
                    </div>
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
                    <div ref={radarRef} className="h-[400px]"></div>
                </Card>
            </div>
        </div>
    );
}
