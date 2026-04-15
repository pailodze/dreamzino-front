'use client';

import React, { FC, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Progress } from '@heroui/progress';

interface BonusProgressProps {
    value?: number;
    wagerMultiplier?: number;
}

const BonusProgress: FC<BonusProgressProps> = ({
    value = 65,
    wagerMultiplier = 1,
}) => {
    const t = useTranslations();
    const [style, setStyle] = useState({});

    useEffect(() => {
        setTimeout(() => {
            let translateX: string;
            if (value < 1) {
                translateX = "1px";
            } else if (value > 99) {
                translateX = "calc(100% - 20px)";
            } else {
                translateX = `calc(${value}% - 10px)`;
            }

            setStyle({ transform: `translateX(${translateX})` });
        }, 100);
    }, [value]);

    return (
        <div className='flex flex-col gap-[18px]'>
            <div className='flex items-center justify-between'>
                <span className='font-gilroy font-semibold text-[14px] leading-[16px] text-white'>
                    {t('profile.wager')}
                </span>
                <span className='font-gilroy font-semibold text-[14px] leading-[16px] text-white'>
                    {`${wagerMultiplier}x`}
                </span>
            </div>
            <div className='relative w-full'>
                <Progress
                    value={value}
                    classNames={{
                        base: 'w-full',
                        track: 'bg-[#ffffff1a] h-[8px] rounded-[17px]',
                        indicator: 'bg-[#35C649] h-[8px] rounded-[17px]',
                    }}
                />
                <div
                    style={style}
                    className="w-full bg-transparent transition-all top-[calc(50%-10px)] duration-500 absolute left-0 flex items-start justify-start"
                >
                    <div className="rounded-full relative bg-white flex items-center justify-center w-[20px] h-[20px]">
                        <div className="rounded-full w-[16px] h-[16px] bg-primary"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BonusProgress;
