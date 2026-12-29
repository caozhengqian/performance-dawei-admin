import { useState } from 'react';
import { Button, Modal, message } from 'antd';

export default function CaptureAI() {
    // 记录用户是否已经点过前置的“流程一”“流程二”
    const [stepOne, setStepOne] = useState(false);
    const [stepTwo, setStepTwo] = useState(false);
    // 是否判定为 AI（弹窗提示）
    const [isAI, setIsAI] = useState(false);

    // 监听“提交流程”点击：未走完前置流程直接提交 => 判定为 AI 脚本
    const handleSubmit = () => {
        if (!stepOne || !stepTwo) {
            setIsAI(true);
            return;
        }
        message.success('流程提交成功');
    };

    return (
        <div className="space-y-5 p-5">
            <div className="flex items-center gap-3">
                <Button type="default" onClick={() => setStepOne(true)}>流程一</Button>
                <Button type="default" onClick={() => setStepTwo(true)}>流程二</Button>
                <Button type="primary" onClick={handleSubmit}>提交流程</Button>
            </div>

            <Modal
                title="AI 检测提示"
                open={isAI}
                onOk={() => setIsAI(false)}
                onCancel={() => setIsAI(false)}
                okText="知道了"
                cancelButtonProps={{ style: { display: 'none' } }}
            >
                你是AI，已取消“提交流程”！
            </Modal>
        </div>
    );
}
