import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
// import './components/Message/index.tsx';
import {findCodeBySourceMap} from './utils/source'
import ErrorStackParser  from "error-stack-parser"
window.addEventListener('error', (event) => {
    const errorStack = ErrorStackParser.parse(event.error as Error)
    console.log('stack',errorStack);
    findCodeBySourceMap(errorStack[0])//传送错误的第一行内容at App (App.tsx:7:16)
});

createRoot(document.getElementById('root')!).render(<App />);
