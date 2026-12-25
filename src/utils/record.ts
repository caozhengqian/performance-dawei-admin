import { record } from 'rrweb';
import { EventType } from '@rrweb/types';
import type { eventWithTime } from '@rrweb/types';

// 回放只保留错误发生前最近 KEEP_SECONDS 秒
const KEEP_SECONDS = 5;
// 全量快照检查点间隔，作为截取「错误前 10 秒」窗口的起点
const CHECKPOINT_MS = 3000;

let events: eventWithTime[] = [];
let emitCount = 0;

// 页面加载后开始监听并录制
export const startRecording = () => {
    try {
        record({
            // 定期产生全量快照，便于出错时按时间窗口截取
            checkoutEveryNms: CHECKPOINT_MS,
            emit(event) {
                emitCount++;
                events.push(event);
                // 每隔一段时间打印一次录制状态，便于排查「0 秒」问题
                if (emitCount === 1 || emitCount % 100 === 0) {
                    console.log('[rrweb] emit', {
                        count: emitCount,
                        type: event.type,
                        timestamp: event.timestamp,
                    });
                }
            },
        });
        console.log('[rrweb] startRecording done');
    } catch (e) {
        console.error('[rrweb] startRecording failed', e);
    }
};

// 出错时取「错误发生前最近 KEEP_SECONDS 秒」的事件快照，并重置缓冲
export const getReplayEvents = (): eventWithTime[] => {
    const cutoff = Date.now() - KEEP_SECONDS * 1000;

    // 从后往前找 cutoff 之前最后一个全量快照作为回放起点，
    // 保证回放能完整重建页面（而不是从某个中间增量事件开始导致黑屏）
    let startIndex = 0;
    for (let i = events.length - 1; i >= 0; i--) {
        if (events[i].type === EventType.FullSnapshot && events[i].timestamp <= cutoff) {
            startIndex = i;
            break;
        }
    }

    const snapshot = events.slice(startIndex);
    const firstTs = snapshot[0]?.timestamp;
    const lastTs = snapshot[snapshot.length - 1]?.timestamp;
    console.log('[rrweb] getReplayEvents', {
        totalEvents: events.length,
        emitCount,
        startIndex,
        snapshotLen: snapshot.length,
        duration: lastTs != null && firstTs != null ? lastTs - firstTs : 0,
        types: snapshot.map((e) => e.type),
    });

    events = [];
    record.takeFullSnapshot();
    return snapshot;
};
