import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
// import './components/Message/index.tsx';
import ErrorStackParser  from "error-stack-parser"
window.addEventListener('error', (event) => {
    const errorStack = ErrorStackParser.parse(event.error as Error)
    console.log('stack',errorStack);
    
});

createRoot(document.getElementById('root')!).render(<App />);
