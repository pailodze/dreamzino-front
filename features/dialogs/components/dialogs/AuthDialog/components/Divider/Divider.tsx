import { FC } from "react";

interface Props {
    text: string;
}

const Divider: FC<Props> = ({ text }) => {
    return (
        <div className="flex items-center gap-2">
            <div className="w-full h-[1px] bg-[#ffffff33]"></div>
            <span className="text-[12px] leading-[20px] font-gilroy font-semibold text-white">
                {text}
            </span>
            <div className="w-full h-[1px] bg-[#ffffff33]"></div>
        </div>
    );
};

export default Divider;
