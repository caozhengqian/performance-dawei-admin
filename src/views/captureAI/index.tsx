import { Button, Modal } from 'antd';

interface UABrand {
    brand: string;
    version: string;
}

export default function CaptureAI() {
    // “Sec-CH-UA”无头浏览器判断：在该按钮的 click 事件中实现
    const handleSecChUA = () => {
        const ua = navigator.userAgent;
        // Sec-CH-UA 客户端提示，浏览器端对应 navigator.userAgentData
        const uaData = (
            navigator as Navigator & { userAgentData?: { brands?: UABrand[] } }
        ).userAgentData;
        const brands = uaData?.brands ?? [];
        const brandNames = brands.map((b) => b.brand);

        const reasons: string[] = [];
        if (navigator.webdriver) reasons.push('navigator.webdriver = true（自动化控制）');
        if (/HeadlessChrome|headless/i.test(ua)) reasons.push('UA 包含 "HeadlessChrome"');
        if (brandNames.length > 0 && !brandNames.includes('Google Chrome')) {
            reasons.push('Sec-CH-UA brands 缺少 "Google Chrome"');
        }

        const isHeadless = reasons.length > 0;
        const content = (
            <div className="space-y-2">
                <div>
                    <b>User-Agent:</b> {ua}
                </div>
                <div>
                    <b>Sec-CH-UA brands:</b>
                    {brandNames.length ? ` [${brandNames.join('、')}]` : ' 不支持（无 userAgentData）'}
                </div>
                <div>
                    <b>判断依据:</b>
                    {reasons.length ? (
                        <ul className="list-disc pl-5">
                            {reasons.map((r) => (
                                <li key={r}>{r}</li>
                            ))}
                        </ul>
                    ) : (
                        ' 未命中无头特征'
                    )}
                </div>
            </div>
        );

        if (isHeadless) {
            Modal.warning({ title: '判定为无头浏览器', content });
        } else {
            Modal.success({ title: '正常浏览器', content });
        }
    };

    // “localStorage 功能检测”判断真实浏览器：在该按钮的 click 事件中实现
    const handleLocalStorage = () => {
        const reasons: string[] = [];
        let isReal = false;
        try {
            const key = '__capture_ai_test__';
            const value = `${Date.now()}`;
            localStorage.setItem(key, value);
            const read = localStorage.getItem(key);
            localStorage.removeItem(key);
            if (read === value) {
                isReal = true;
            } else {
                reasons.push('写入与读取结果不一致');
            }
        } catch (e) {
            reasons.push(`localStorage 抛异常：${(e as Error).message}`);
        }

        const content = (
            <div className="space-y-2">
                <div>
                    <b>localStorage 功能检测:</b>
                    {isReal ? ' 通过（可正常写入/读取/删除）' : ' 未通过'}
                </div>
                <div>
                    <b>判断依据:</b>
                    {reasons.length ? (
                        <ul className="list-disc pl-5">
                            {reasons.map((r) => (
                                <li key={r}>{r}</li>
                            ))}
                        </ul>
                    ) : (
                        ' 无异常'
                    )}
                </div>
            </div>
        );

        if (isReal) {
            Modal.success({ title: '真实浏览器', content });
        } else {
            Modal.warning({ title: '疑似非真实浏览器', content });
        }
    };

    return (
        <div className="space-y-5 p-5">
            <div className="bg-[var(--dark-bg-color)] rounded-[5px] p-5 text-[var(--dark-color)]">
                <div className="text-base font-semibold">1.流程判断AI</div>
                <div data-flow-guard className="mt-5">
                    <div className="flex items-center gap-3">
                        <Button type="default">流程一</Button>
                        <Button type="default">流程二</Button>
                        <Button type="primary">提交流程</Button>
                    </div>
                </div>
            </div>

            <div className="bg-[var(--dark-bg-color)] rounded-[5px] p-5 text-[var(--dark-color)]">
                <div className="text-base font-semibold">2.是否无头浏览器</div>
                <div className="mt-5">
                    <Button type="primary" onClick={handleSecChUA}>
                        Sec-CH-UA判断
                    </Button>
                </div>
            </div>

            <div className="bg-[var(--dark-bg-color)] rounded-[5px] p-5 text-[var(--dark-color)]">
                <div className="text-base font-semibold">3.判断真实浏览器</div>
                <div className="mt-5">
                    <Button type="primary" onClick={handleLocalStorage}>
                        localstorage功能检测
                    </Button>
                </div>
            </div>
        </div>
    );
}
