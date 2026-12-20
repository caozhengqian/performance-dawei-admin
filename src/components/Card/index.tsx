import React from 'react';
interface Props {
    title?: string;
    children?: React.ReactNode;
    callback?: (params: string) => void;
}
const Card: React.FC<Props> = (props) => {
    const event = new Event('on-card-click'); // 添加事件中心
    const clickCard = () => {
        event.params = { name: '我是参数' };
        window.dispatchEvent(event); // 触发事件
    };
    return (
        <div className="bg-white rounded-[5px] border border-[#ccc] max-w-[400px] shadow-[2px_2px_2px_#ccc]">
            <header className="flex justify-between items-center border-b border-[#ccc] p-3 bg-[#0885ff] text-white">
                <div>{props.title || '标题'}</div>
                <div className="text-sm">副标题</div>
            </header>
            <main className="min-h-[200px] border-b border-[#ccc] p-2.5">{props.children}</main>
            <footer className="flex justify-end items-center p-2.5">
                <button className="bg-[#0885ff] ml-2.5 px-2.5 py-[3px] text-white" onClick={clickCard}>
                    确定
                </button>
                <button className="bg-[#0885ff] ml-2.5 px-2.5 py-[3px] text-white">取消</button>
            </footer>
        </div>
    );
};
//扩充event类型
declare global {
    interface Event {
        params: { name: string };
    }
}
export default Card;
// export default function Card(props: Props) {
//     console.log(props);
// }
