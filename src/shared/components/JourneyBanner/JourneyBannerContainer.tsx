"use client";
import {FC, ReactNode} from "react";
import Image from "next/image";

interface Props {
    backgroundImage: string;
    desktopImage: string;
    children: ReactNode;
    onClick?: () => void;
}

const JourneyBannerContainer: FC<Props> = ({backgroundImage, desktopImage, children, onClick}) => {
    return (
        <div
            className="relative overflow-clip rounded-[16px] h-[193px] md:h-[323px] w-full backdrop-blur-[24px] md:backdrop-blur-none cursor-pointer"
            onClick={onClick}
        >
            {/* Mobile: full background image */}
            {backgroundImage && (
                <Image
                    src={backgroundImage}
                    alt=""
                    fill
                    className="absolute inset-0 object-cover pointer-events-none md:hidden"
                    priority
                />
            )}
            {/* Desktop: gradient background */}
            <div
                className="absolute inset-0 hidden md:block"
                style={{backgroundImage: "linear-gradient(39deg, rgb(44, 24, 66) 4%, rgba(83, 47, 130, 0.2) 100%)"}}
            />
            {/* Desktop: right-side decorative image */}
            {desktopImage && (
                <div className="absolute right-0 top-[-50px] bottom-0 w-[527px] hidden md:block">
                    <Image
                        src={desktopImage}
                        alt=""
                        fill
                        className="object-cover object-center pointer-events-none"
                        priority
                    />
                </div>
            )}
            {/* Content */}
            <div className="relative z-10 h-full pt-[13px] pb-[14px] md:py-[24px] md:flex md:flex-col md:justify-between">
                {children}
            </div>
        </div>
    );
};

export default JourneyBannerContainer;
