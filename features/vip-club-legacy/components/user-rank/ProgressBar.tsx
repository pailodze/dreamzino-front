'use client'

import {FC, useEffect, useState} from "react";
import {Progress} from "@heroui/progress";
import clsx from "clsx";

interface Props {
    progressValue: number;
}

const ProgressBar: FC<Props> = ({progressValue}) => {
    const [style, setStyle] = useState({});


    useEffect(() => {
        if (!progressValue) return;

        setTimeout(() => {
            let translateX: string;
            if (progressValue < 1) {
                translateX = "1px";
            } else if (progressValue > 99) {
                translateX = "calc(100% - 9px)";
            } else {
                translateX = `calc(${progressValue}% - 9px)`;
            }

            setStyle({transform: `translateX(${translateX})`});
        }, 100);
    }, [progressValue]);

    return (
        <div className='relative'>
            <Progress value={progressValue} classNames={{
                base: "w-full",
                track: "h-2 bg-white/10 rounded-full",
                indicator: "bg-primary rounded-[4px]",
            }}/>
            <div
                style={style}
                className="w-full flex-col gap-[7px] bg-transparent transition-all duration-500 absolute top-[calc(50%-10px)] left-0 flex items-start justify-start"
            >
                <div className={clsx("w-fit flex flex-col gap-[7px]", {
                    'items-center': progressValue > 10,
                })}>
                    <div className="rounded-full relative bg-white flex items-center justify-center w-[18px] h-[18px]">
                        <div className={clsx("rounded-full w-[12px] h-[12px] bg-primary")}></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProgressBar;