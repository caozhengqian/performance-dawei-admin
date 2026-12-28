import { Card, Tag, Tooltip, Empty, Table } from 'antd';
import type { TableProps } from 'antd';
import type { ReactNode } from 'react';
import { useStore, type VitalMetric, type BehaviorEvent, type ResourceRecord } from '../../store';

// 指标元信息：key 对应 web-vitals 的 name
const METRICS: {
    key: VitalMetric['name'];
    label: string;
    unit: string;
    desc: string;
    placeholder?: string;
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
        placeholder: '等待交互',
    },
    {
        key: 'CLS',
        label: 'CLS',
        unit: '',
        desc: '累计布局偏移：衡量页面视觉稳定性，越小越好。',
    },
];

// wrk 压测结果（testAliyun，10 次平均，原始结果见 res.md）
const BENCHMARK = {
    qps: { value: '72.34', unit: 'req/s' },
    throughput: { value: '195.04', unit: 'KB/s' },
    spec: [
        { label: 'CPU', value: '2核2G' },
        { label: '宽带', value: '3M' },
        { label: '磁盘', value: '40GB' },
        { label: '压测', value: '4线程10秒请求1万次' },
    ],
};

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

function formatTime(timestamp: number) {
    const d = new Date(timestamp);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

// 资源 URL 只保留 pathname，便于展示
function shortName(name: string) {
    try {
        return new URL(name).pathname;
    } catch {
        return name;
    }
}

function formatSize(bytes: number) {
    if (!bytes) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

// 一次「访问」：一次路由跳转及其后发生的按钮点击
interface Visit {
    key: number;
    route: string;
    time: number;
    implicit: boolean;
    clicks: BehaviorEvent[];
}

// 按时间顺序构建访问时间线：每次路由跳转单独成段，不与同路由的历史合并
function buildVisits(behaviors: BehaviorEvent[]): Visit[] {
    const visits: Visit[] = [];
    let current: Visit | null = null;
    for (const b of behaviors) {
        if (b.type === 'route') {
            current = { key: b.id, route: b.route, time: b.timestamp, implicit: false, clicks: [] };
            visits.push(current);
        } else if (current) {
            current.clicks.push(b);
        } else {
            // 首次跳转之前就发生的点击（初始页面）
            current = { key: b.id, route: b.route, time: b.timestamp, implicit: true, clicks: [b] };
            visits.push(current);
        }
    }
    return visits.reverse(); // 最近的时间排最上面
}

// 静态文件资源（script/link/img/css/font 等），区别于接口请求（fetch/xmlhttprequest）
function isFileResource(r: ResourceRecord) {
    return !['fetch', 'xmlhttprequest', 'beacon', 'navigation', 'iframe'].includes(r.initiatorType);
}

const resourceColumns: TableProps<ResourceRecord>['columns'] = [
    {
        title: '路由',
        dataIndex: 'route',
        key: 'route',
        width: 120,
        render: (r: string) => <span className="font-mono text-xs">{r}</span>,
    },
    {
        title: '资源',
        dataIndex: 'name',
        key: 'name',
        render: (n: string) => (
            <span className="font-mono text-xs" title={n}>
                {shortName(n)}
            </span>
        ),
    },
    {
        title: '传输时间',
        dataIndex: 'duration',
        key: 'duration',
        width: 100,
        render: (t: number) => `${t} ms`,
    },
    {
        title: '大小',
        dataIndex: 'size',
        key: 'size',
        width: 100,
        render: (s: number) => (s > 0 ? formatSize(s) : '—'),
    },
];

export default function Monitor() {
    const vitals = useStore((state) => state.vitals);
    const behaviors = useStore((state) => state.behaviors);
    const resources = useStore((state) => state.resources);

    return (
        <div className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">性能监控</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {METRICS.map((m) => {
                    const metric = vitals[m.key];
                    const rating = metric ? RATING[metric.rating] : null;
                    return (
                        <StatCard
                            key={m.key}
                            label={m.label}
                            desc={m.desc}
                            tag={rating && <Tag color={rating.color}>{rating.text}</Tag>}
                            value={
                                metric ? (
                                    <>
                                        {formatValue(metric)}
                                        <span className="ml-1 text-base font-normal text-gray-400">{m.unit}</span>
                                    </>
                                ) : (
                                    <span className="text-gray-300">{m.placeholder ?? '—'}</span>
                                )
                            }
                        />
                    );
                })}
                <BenchCard />
            </div>

            <Card title="用户行为">
                {behaviors.length === 0 ? (
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="暂无行为记录" />
                ) : (
                    <div className="space-y-4">
                        {buildVisits(behaviors).map((v) => (
                            <div key={v.key}>
                                <div className="mb-2 flex items-center gap-2">
                                    {!v.implicit && <Tag color="blue">路由跳转</Tag>}
                                    <span className="font-mono text-sm font-semibold text-[#1677ff]">{v.route}</span>
                                    <span className="text-xs text-gray-400">{formatTime(v.time)}</span>
                                </div>
                                {v.clicks.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        {v.clicks.map((c) => (
                                            <Tag key={c.id} color="green" style={{ marginInlineEnd: 0 }}>
                                                {c.label}
                                                <span className="ml-1 text-xs opacity-70">{formatTime(c.timestamp)}</span>
                                            </Tag>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            <Card title="资源加载">
                <Table
                    size="small"
                    rowKey="id"
                    columns={resourceColumns}
                    dataSource={[...resources].reverse()}
                    pagination={{ pageSize: 10, hideOnSinglePage: true }}
                    rowClassName={(record) => (isFileResource(record) ? 'bg-yellow-50' : '')}
                />
            </Card>
        </div>
    );
}

function StatCard({ label, desc, tag, value }: { label: string; desc: string; tag?: ReactNode; value: ReactNode }) {
    return (
        <Tooltip title={desc} placement="bottom">
            <Card className="h-full">
                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">{label}</span>
                    {tag}
                </div>
                <div className="mt-2 text-3xl font-semibold tabular-nums">{value}</div>
            </Card>
        </Tooltip>
    );
}

function BenchCard() {
    return (
        <Tooltip title="wrk 压测结果（10 次平均）" placement="bottom">
            <Card className="h-full">
                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">压测结果</span>
                    <Tag color="blue">平均</Tag>
                </div>
                <div className="mt-2 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm text-gray-400">QPS</span>
                        <span className="text-xl font-semibold tabular-nums">
                            {BENCHMARK.qps.value}
                            <span className="ml-1 text-sm font-normal text-gray-400">{BENCHMARK.qps.unit}</span>
                        </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm text-gray-400">吞吐量</span>
                        <span className="text-xl font-semibold tabular-nums">
                            {BENCHMARK.throughput.value}
                            <span className="ml-1 text-sm font-normal text-gray-400">{BENCHMARK.throughput.unit}</span>
                        </span>
                    </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-gray-200 pt-2 text-xs">
                    {BENCHMARK.spec.map((s) => (
                        <span key={s.label} className="flex items-center gap-1.5">
                            <span className="text-gray-400">{s.label}</span>
                            <span className="font-medium">{s.value}</span>
                        </span>
                    ))}
                </div>
            </Card>
        </Tooltip>
    );
}
