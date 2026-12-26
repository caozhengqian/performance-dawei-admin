import { useEffect, useRef, useState } from 'react';
import {findCodeBySourceMap}  from "../../utils/source"
import { useStore } from '../../store';
import { Button } from 'antd';
import rrwebPlayer from 'rrweb-player';
import 'rrweb-player/dist/style.css';
import type { eventWithTime } from '@rrweb/types';

interface SourceInfo {
    code: string;
    line: number;
    source: string;
    fileName: string;
}

const CONTEXT_LINES = 5;

function ReplayPlayer({ events }: { events: eventWithTime[] }) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!ref.current) return;
        // console.log('[rrweb] ReplayPlayer mount', {
        //     eventsLen: events.length,
        //     firstTs: events[0]?.timestamp,
        //     lastTs: events[events.length - 1]?.timestamp,
        //     duration: events.length
        //         ? events[events.length - 1].timestamp - events[0].timestamp
        //         : 0,
        // });
        new rrwebPlayer({
            target: ref.current,
            props: { events, width: 800, height: 450, autoPlay: false },
        });
    }, [events]);
    return <div ref={ref} />;
}

export default function Source() {
    const [source, setSource] = useState<SourceInfo | null>(null);
    const [replaying, setReplaying] = useState(false);
    const errorStack = useStore((state) => state.errorStack);

    useEffect(() => {
        if (!errorStack) return;
        findCodeBySourceMap(errorStack.stackFormat[0]).then(setSource);
    }, [errorStack]);

    const lines = source ? source.code.split('\n') : [];
    const errorLine = source?.line ?? 0;
    const start = Math.max(0, errorLine - 1 - CONTEXT_LINES);
    const end = Math.min(lines.length, errorLine + CONTEXT_LINES);
    const shown = lines.slice(start, end);

    // 补全为完整路径：prod 下 sourcemap 的 source 形如 "../../src/xxx.tsx"，
    // dev 下 source 可能只有文件名，此时用 fileName（完整的源文件路径）兜底
    const cleanPath = (p: string) =>
        p
            .replace(/^https?:\/\/[^/]+\//, '') // 去掉 origin
            .replace(/^(\.\.\/)+/, '') // 去掉相对前缀 ../../
            .replace(/^\.\//, ''); // 去掉 ./
    const sourcePath = source
        ? cleanPath(source.source).includes('/')
            ? cleanPath(source.source)
            : cleanPath(source.fileName)
        : '';

    return (
        <div className="space-y-5">
            <div className="bg-[var(--dark-home-bg-color)] p-5 overflow-auto h-[calc(100vh-90px)]">
                <div className="min-h-[calc(100vh-200px)]">
                    <h1 className="text-2xl font-bold mb-4">错误回溯</h1>
                    <pre className="mb-4">
                        {errorStack?.stack}
                    </pre>
                    <h1 className="text-2xl font-bold mb-4 flex items-baseline gap-2">
                        <span>源文件</span>
                        {sourcePath && (
                            <span className="text-sm font-normal font-mono text-gray-500 break-all">
                                {sourcePath}
                            </span>
                        )}
                    </h1>
                    {source ? (
                        <pre className="mb-4 font-mono text-sm leading-6">
                            {shown.map((codeLine, i) => {
                                const lineNo = start + i + 1;
                                const isError = lineNo === errorLine;
                                return (
                                    <div key={lineNo} className={isError ? 'bg-red-500/20 text-red-500' : ''}>
                                        <span className="inline-block w-10 pr-4 text-right select-none text-gray-500">
                                            {lineNo}
                                        </span>
                                        <span>{codeLine || ' '}</span>
                                    </div>
                                );
                            })}
                        </pre>
                    ) : (
                        <div className="mb-4 text-sm text-gray-500">
                            无法还原源码（sourcemap 不存在或不可访问）
                        </div>
                    )}

                    <h1 className="text-2xl font-bold mb-4">错误回放</h1>
                    <Button
                        type="primary"
                        onClick={() => setReplaying((v) => !v)}
                        disabled={!errorStack?.rrwebEvents?.length}
                    >
                        {replaying ? '关闭回放' : '回放'}
                    </Button>
                    {!errorStack?.rrwebEvents?.length && (
                        <span className="ml-3 text-sm text-gray-500">暂无录制数据</span>
                    )}
                    {replaying && errorStack?.rrwebEvents?.length ? (
                        <div className="mt-4">
                            <ReplayPlayer events={errorStack.rrwebEvents} />
                        </div>
                    ) : null}
                </div>
            </div>
        </div>

    );
}
