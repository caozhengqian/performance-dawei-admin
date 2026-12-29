import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
// import './components/Message/index.tsx';
import ErrorStackParser  from "error-stack-parser"
import { useStore } from './store';
import { startRecording, getReplayEvents } from './utils/record';
import { initVitals } from './utils/vitals';
import { initClickTracking, initFlowGuard } from './utils/behavior';
import { initResourceTracking } from './utils/resources';

// 尽早注册 Web Vitals 采集，保证 FCP / LCP 等指标测量准确
initVitals();

// 全局监听 antd Button 点击，记录用户行为
initClickTracking();

// 流程守卫：全局判断是否按顺序点击流程按钮，防御 AI 直接“提交流程”
initFlowGuard();

// 持续监听资源加载，记录 name / TTFB / size
initResourceTracking();

// 页面加载后开始录制，供“错误回放”使用
startRecording();

window.addEventListener('error', (event) => {
    const errorStack = ErrorStackParser.parse(event.error as Error)
    // console.log('stack',errorStack);
        const ErrorReact={
        stackFormat: errorStack,
        message: event.error.message,
        name: event.error.name,
        stack:event.error.stack,
        rrwebEvents: getReplayEvents(),
    }
    useStore.getState().updateErrorStack(ErrorReact);

    // console.log('ErrorReact',ErrorReact);
    // localStorage.setItem('ErrorReact', JSON.stringify(ErrorReact));
});

createRoot(document.getElementById('root')!).render(<App />);
