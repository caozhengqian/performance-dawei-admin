import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
// import './components/Message/index.tsx';
import ErrorStackParser  from "error-stack-parser"
import { useStore } from './store';
window.addEventListener('error', (event) => {
    const errorStack = ErrorStackParser.parse(event.error as Error)
    // console.log('stack',errorStack);
        const ErrorReact={
        stackFormat: errorStack,
        message: event.error.message,
        name: event.error.name,
        stack:event.error.stack
    }
    useStore.getState().updateErrorStack(ErrorReact);

    // console.log('ErrorReact',ErrorReact);
    // localStorage.setItem('ErrorReact', JSON.stringify(ErrorReact));
});

createRoot(document.getElementById('root')!).render(<App />);
