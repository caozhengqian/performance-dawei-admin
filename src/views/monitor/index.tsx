import { Card, Tag, Tooltip, Empty, Table } from 'antd';
import type { TableProps } from 'antd';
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

// wrk 压测结果（10 次平均，原始结果见 wrk结果.md）
// 服务器配置 + 三组对比：http/IP、http2/IP、https/域名
const BENCHMARK = {
    server: [
        { label: 'CPU', value: '2核2G' },
        { label: '宽带', value: '3M' },
        { label: '磁盘', value: '40GB' },
    ],
    groups: [
        {
            title: 'http1打到服务器IP',
            host: '106.15.154.143',
            qps: { value: '72.34', unit: 'req/s' },
            throughput: { value: '195.04', unit: 'KB/s' },
            accent: 'border-l-blue-400',
            box: 'bg-blue-50/40',
            badge: 'bg-blue-50 text-blue-600',
        },
        {
            title: 'http2打到服务器IP',
            host: '106.15.154.143',
            qps: { value: '634.07', unit: 'req/s' },
            throughput: { value: '238.40', unit: 'KB/s' },
            accent: 'border-l-violet-400',
            box: 'bg-violet-50/40',
            badge: 'bg-violet-50 text-violet-600',
        },
        {
            title: 'https打到域名',
            host: 'www.react19.bond',
            qps: { value: '25.89', unit: 'req/s' },
            throughput: { value: '64.87', unit: 'KB/s' },
            accent: 'border-l-orange-400',
            box: 'bg-orange-50/40',
            badge: 'bg-orange-50 text-orange-600',
        },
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
    const behaviors = useStore((state) => state.behaviors);
    const resources = useStore((state) => state.resources);

    return (
        <div className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">性能监控</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <VitalsCard />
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

function VitalsCard() {
    const vitals = useStore((state) => state.vitals);
    return (
        <Card className="h-full">
            <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Web Vitals</span>
                <Tag color="geekblue">FCP / LCP / INP / CLS</Tag>
            </div>
            <div className="mt-3 space-y-3">
                {METRICS.map((m) => {
                    const metric = vitals[m.key];
                    const rating = metric ? RATING[metric.rating] : null;
                    return (
                        <div key={m.key} className="flex items-center justify-between gap-3">
                            <Tooltip title={m.desc} placement="bottom">
                                <span className="text-sm text-gray-400">{m.label}</span>
                            </Tooltip>
                            <span className="flex items-center gap-2">
                                <span className="text-xl font-semibold tabular-nums">
                                    {metric ? (
                                        <>
                                            {formatValue(metric)}
                                            <span className="ml-1 text-sm font-normal text-gray-400">{m.unit}</span>
                                        </>
                                    ) : (
                                        <span className="text-gray-300">{m.placeholder ?? '—'}</span>
                                    )}
                                </span>
                                {rating && <Tag color={rating.color}>{rating.text}</Tag>}
                            </span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

function BenchCard() {
    return (
        <Tooltip title="wrk 压测结果（10 次平均，原始结果见 wrk结果.md）" placement="bottom">
            <Card className="h-full lg:col-span-2">
                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">压测结果</span>
                    <Tag color="blue">10 次平均</Tag>
                </div>

                <div className="mt-4">
                    <div className="text-xs font-medium text-gray-400">服务器配置</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                        {BENCHMARK.server.map((s) => (
                            <span key={s.label} className="flex items-center gap-1.5">
                                <span className="text-gray-400">{s.label}</span>
                                <span className="font-medium">{s.value}</span>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4">
                    {BENCHMARK.groups.map((g) => (
                        <div key={g.title} className={`rounded-lg border border-gray-200 border-l-4 p-3 ${g.accent} ${g.box}`}>
                            <span className={`inline-block rounded px-2 py-0.5 text-base font-semibold ${g.badge}`}>
                                {g.title}
                            </span>
                            <div className="mt-2 font-mono text-xs text-gray-400">{g.host}</div>
                            <div className="mt-2 space-y-2">
                                <MetricRow label="QPS" metric={g.qps} />
                                <MetricRow label="吞吐量" metric={g.throughput} />
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </Tooltip>
    );
}

function MetricRow({ label, metric }: { label: string; metric: { value: string; unit: string } }) {
    return (
        <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm text-gray-400">{label}</span>
            <span className="text-xl font-semibold tabular-nums">
                {metric.value}
                <span className="ml-1 text-sm font-normal text-gray-400">{metric.unit}</span>
            </span>
        </div>
    );
}
