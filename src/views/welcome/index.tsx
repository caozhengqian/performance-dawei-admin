import WelcomePNG from '../../assets/welcome-bg.png'
export default function Welcome() {
    return (
        <div className="flex justify-center items-center rounded-[5px] bg-[var(--dark-bg-color)]">
            <div className="relative bottom-10">
                <div className="text-[30px] leading-[42px] text-[var(--dark-color)]">欢迎使用</div>
                <div className="text-[40px] leading-[62px] text-[#1677ff]">React-admin/18/19企业中台通用管理系统</div>
                <div className="text-center text-sm text-[#808080]">React19、Zustand 、Antd、TypeScript</div>
            </div>
            <div
                className="bg-no-repeat bg-contain w-[370px] h-[320px] ml-[100px]"
                style={{ backgroundImage: `url(${WelcomePNG})` }}
            ></div>
        </div>
    );
}
