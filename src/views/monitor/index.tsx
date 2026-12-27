import { Card, Tag, Tooltip } from 'antd';
import { useStore, type VitalMetric } from '../../store';

// 指标元信息：key 对应 web-vitals 的 name
const METRICS: {
    key: VitalMetric['name'];
    label: string;
    unit: string;
    desc: string;
}[] = [
    {
        key: 'FCP',
        label: 'FCP',
        unit: 'ms',
        desc: '首次内容绘制：页面首次渲染出文本或图片的时间。',
    },
    {
        key: 'LCP',
        label: 'LCP',
        unit: 'ms',
        desc: '最大内容绘制：视口内最大内容元素渲染完成的时间。',
    },
    {
        key: 'INP',
        label: 'INP',
        unit: 'ms',
        desc: '交互到下次绘制：页面响应交互的延迟，随交互不断更新。',
    },
    {
        key: 'CLS',
        label: 'CLS',
        unit: '',
        desc: '累计布局偏移：衡量页面视觉稳定性，越小越好。',
    },
];

// 评级展示：good / needs-improvement / poor
const RATING: Record<VitalMetric['rating'], { text: string; color: string }> = {
    good: { text: '良好', color: 'green' },
    'needs-improvement': { text: '需改进', color: 'orange' },
    poor: { text: '较差', color: 'red' },
};

function formatValue(metric: VitalMetric) {
    if (metric.name === 'CLS') return metric.value.toFixed(3);
    return `${Math.round(metric.value)}`;
}

export default function Monitor() {
    const vitals = useStore((state) => state.vitals);

    return (
        <div className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">性能监控</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {METRICS.map((m) => (
                    <MetricCard key={m.key} meta={m} metric={vitals[m.key]} />
                ))}
            </div>
        </div>
    );
}

function MetricCard({ meta, metric }: { meta: (typeof METRICS)[number]; metric?: VitalMetric }) {
    const rating = metric ? RATING[metric.rating] : null;
    return (
        <Tooltip title={meta.desc} placement="bottom">
            <Card className="h-full">
                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">{meta.label}</span>
                    {rating && <Tag color={rating.color}>{rating.text}</Tag>}
                </div>
                <div className="mt-2 text-3xl font-semibold tabular-nums">
                    {metric ? (
                        <>
                            {formatValue(metric)}
                            <span className="ml-1 text-base font-normal text-gray-400">{meta.unit}</span>
                        </>
                    ) : (
                        <span className="text-gray-300">—</span>
                    )}
                </div>
            </Card>
        </Tooltip>
    );
}
