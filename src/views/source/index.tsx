import { useEffect, useState } from 'react';
import {findCodeBySourceMap}  from "../../utils/source"
import { useStore } from '../../store';

export default function Source() {
    const [code, setCode] = useState('');
    const errorStack = useStore((state) => state.errorStack);

    useEffect(() => {
        if (!errorStack) return;
        findCodeBySourceMap(errorStack.stackFormat[0]).then(setCode);
    }, [errorStack]);

    return (
        <div className="space-y-5">
            <div className="bg-[var(--dark-home-bg-color)] p-5 overflow-auto h-[calc(100vh-90px)]">
                <div className="min-h-[calc(100vh-200px)]">
                    <h1 className="text-2xl font-bold mb-4">错误回溯</h1>
                    <pre className="mb-4">
                        {errorStack?.stack}
                    </pre>
                     <h1 className="text-2xl font-bold mb-4">源文件</h1>
                    <pre className="mb-4">
                        {code}
                    </pre>
                </div>
            </div>
        </div>

    );
}
