"use client";
import {FC} from "react";
import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";

interface Props {
    stageNumber: number;
    totalStages: number;
    title: string;
    description: string;
    rewardText?: string;
    buttonText: string;
    onButtonClick: () => void;
    isFinalStage?: boolean;
}

const JourneyBannerHeader: FC<Props> = ({stageNumber, totalStages, title, description, rewardText, buttonText, onButtonClick, isFinalStage}) => {
    return (
        <>
            {/* Mobile header */}
            <div className="flex items-center justify-between px-[16px] md:hidden">
                <div className="flex flex-col gap-[4px]">
                    <p className="font-gilroy font-semibold text-[12px] leading-normal text-[#fbce04]">
                        {isFinalStage ? (
                            <span className="text-[14px]">Final stage</span>
                        ) : (
                            <>
                                <span>Stage </span>
                                <span className="font-medium">{stageNumber}</span>
                                <span className="font-medium text-[11px] text-white/60">/{totalStages}</span>
                            </>
                        )}
                    </p>
                    <p className="font-gilroy font-extrabold text-[16px] leading-normal text-white">
                        {title}
                    </p>
                </div>
                <Button
                    variant={ButtonVariantEnum.Primary}
                    size={ButtonSizeEnum.Medium}
                    onClick={onButtonClick}
                >
                    {buttonText}
                </Button>
            </div>

            {/* Desktop header */}
            <div className="hidden md:flex items-start justify-between px-[24px]">
                <div className="flex flex-col gap-[4px] max-w-[592px]">
                    <div className="flex flex-col">
                        <p className="font-gilroy font-bold text-[24px] leading-[28px] text-white whitespace-nowrap">
                            {title}
                        </p>
                        {rewardText && (
                            <p className="font-gilroy font-black text-[36px] leading-[40px] text-[#fbce04] uppercase whitespace-nowrap">
                                {rewardText}
                            </p>
                        )}
                    </div>
                    <p className="font-gilroy font-medium text-[16px] leading-[20px] text-white">
                        {description}
                    </p>
                </div>
                <Button
                    variant={ButtonVariantEnum.Primary}
                    size={ButtonSizeEnum.Medium}
                    onClick={onButtonClick}
                >
                    {buttonText}
                </Button>
            </div>
        </>
    );
};

export default JourneyBannerHeader;
