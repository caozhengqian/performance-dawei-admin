import { useEffect, useRef } from 'react';
// 引入 echarts 核心模块
import * as echarts from 'echarts/core';
// 引入需要的图表
import { LineChart, PieChart, RadarChart } from 'echarts/charts';
// 引入需要的组件
import { LegendComponent, TitleComponent, TooltipComponent, GridComponent } from 'echarts/components';
// 标签自动布局、全局过渡动画等特性
import { LabelLayout, UniversalTransition } from 'echarts/features';
// 引入 Canvas 渲染器
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsType } from 'echarts/core';

// 注册必须的组件
echarts.use([
    LegendComponent,
    TitleComponent,
    TooltipComponent,
    GridComponent,
    LineChart,
    PieChart,
    RadarChart,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
]);

interface ChartProps {
    option?: echarts.EChartsCoreOption;
    className?: string;
}

const Chart: React.FC<ChartProps> = ({ option, className }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const instanceRef = useRef<EChartsType>();

    useEffect(() => {
        if (containerRef.current) {
            const instance = echarts.init(containerRef.current);
            instanceRef.current = instance;
            return () => {
                instance.dispose();
                instanceRef.current = undefined;
            };
        }
    }, []);

    useEffect(() => {
        if (instanceRef.current && option) {
            instanceRef.current.setOption(option);
        }
    }, [option]);

    return <div ref={containerRef} className={className}></div>;
};

export default Chart;
