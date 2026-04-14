"use client";

import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import useSideMenuStore from "@/shared/stores/side-menu.store";
import { useTranslations } from "next-intl";

interface Props {
    availableTicketsCount: number;
}

const WheelSideNavCard: FC<Props> = ({ availableTicketsCount }) => {
    const { isOpen } = useSideMenuStore();
    const [opacity, setOpacity] = useState(0);
    const t = useTranslations('sideNav');

    useEffect(() => {
        setTimeout(() => {
            if (isOpen) {
                setOpacity(1);
            } else {
                setOpacity(0);
            }
        }, 100)
    }, [isOpen]);

    return isOpen && <Link
        href="/wheel"
        style={{
            opacity: opacity,
            background:
                "linear-gradient(90deg, rgba(251, 206, 4, 0) 0%, rgba(251, 206, 4, 0) 30%, rgba(251, 206, 4, 0.1) 65%, rgba(251, 206, 4, 0.2) 100%)",
        }}
        className="flex transition-opacity rounded-[8px] flex-col pl-3.5 min-h-[68px] gap-1 self-start max-w-[162px] w-full justify-center relative bg-gradient-to-r from-black via-black to-primary"
    >
        <div className="w-full h-full absolute flex items-center left-[107px]">
            <Image
                src="/images/sidenav/wheel-large.webp"
                alt="Wheel Side Nav Image"
                width={92}
                height={90}
                className="w-[92px] h-[90px]"
            />
        </div>
        <span className="font-gilroy font-extrabold text-[12px] leading-[16px] text-primary">
            {t('spinTheWheel')}
        </span>
        <div className="flex items-center gap-0.5">
            <div className="font-gilroy font-medium text-[12px] leading-[18px]">
                <span className="text-[#FFFFFF99]">{t('multiplier')}:</span>{" "}
                <span className="text-white">{(availableTicketsCount ?? 0)}X</span>
            </div>
        </div>
    </Link>
};

export default WheelSideNavCard;
