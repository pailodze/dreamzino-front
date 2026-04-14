"use client";
import {IUser} from "@/shared/types/interfaces/user.interface";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface Props {
    user: IUser;
}

const TrustpilotCarouselItem = ({user}: Props) => {
    const [emblaRef] = useEmblaCarousel(
        { loop: true, align: "start" },
        [
            Autoplay({
                delay: 3000,
                stopOnInteraction: false,
            }),
        ]
    );

    const handleButtonClick = () => {
        window.open('https://www.trustpilot.com/review/mybc.game', '_blank')
    }

    return (
        <div className="relative overflow-y-hidden">
            <Image
                src="/images/hero/trustpilot-badge.svg"
                alt="Trustpilot"
                width={270}
                height={49}
                className="absolute top-0 right-0 z-10 pointer-events-none w-[137.5px] h-[25px] md:w-[270px] md:h-[49px] rounded-bl-[16px]"
            />

            {/* Review cards carousel */}
            <div
                className="absolute hidden md:block"
                style={{
                    right: 0,
                    top: '123px',
                    width: 'clamp(182px, 54.78vw, 368.25px)',
                    height: 'clamp(95px, 25vw, 164.64px)',
                    zIndex: 1
                }}
            >
                <div className="overflow-y-hidden" ref={emblaRef} style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    <div className="flex">
                        {/* First review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            6 hours ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Many great slots and promotions
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        New 5-star casino. My first impression is a really solid casino; I was able to withdraw directly and deposit everything again.
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#0ECC68]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            RL
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Rene Lulla
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Second review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(4)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                            {/* Empty star */}
                            <svg style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#1A1726" stroke="#73768C" strokeWidth="0.634318"/>
                            </svg>
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            2 days ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Fantastic casino
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Fantastic casino, great website and game selection. Banking is really fast and bonuses are generous! Support staff are...
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#0E93CC]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            CW
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Charlotte Wilson
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Third review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            1 day ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Fast withdrawals and great games
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Lightning-fast withdrawals and an amazing selection of slots. The verification process was quick and easy. Highly recommended!
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#CC0E68]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            MJ
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Michael Johnson
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Fourth review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            3 days ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Best crypto casino experience
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Seamless crypto deposits and withdrawals. The platform is user-friendly and the customer support team is always helpful and responsive.
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#CC8A0E]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            ST
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Sarah Thompson
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Fifth review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(4)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                            {/* Empty star */}
                            <svg style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#1A1726" stroke="#73768C" strokeWidth="0.634318"/>
                            </svg>
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            4 days ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Great variety of games
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Love the game selection here. Tons of slots and live dealer games. Would give 5 stars if the mobile app had more features.
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#8A0ECC]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            DB
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            David Brown
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Sixth review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            5 hours ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Excellent customer service
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Had an issue with my deposit and the support team resolved it within minutes. Professional and friendly service. Will definitely play here again!
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#0ECC3D]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            EW
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Emma White
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Seventh review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(4)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                            {/* Empty star */}
                            <svg style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#1A1726" stroke="#73768C" strokeWidth="0.634318"/>
                            </svg>
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            1 week ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Good bonuses and promotions
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Regular bonuses keep things interesting. Wagering requirements are fair. Only downside is limited payment methods compared to competitors.
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#CC400E]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            JM
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            James Miller
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Eighth review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            12 hours ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Trustworthy and reliable
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        Been playing for 3 months now. All my withdrawals have been processed without issues. Fair games and transparent policies. Highly trustworthy!
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#0E40CC]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            OG
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Olivia Garcia
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>

                        {/* Ninth review card */}
                        <div
                            className="flex-[0_0_76.9%] flex flex-col"
                            style={{
                                width: 'clamp(140px, 42.14vw, 283.27px)',
                                height: 'clamp(95px, 25vw, 164.64px)',
                                padding: 'clamp(6px, 1.5vw, 11.0717px)',
                                gap: 'clamp(7px, 2vw, 13.84px)',
                                background: '#1A1726',
                                border: '0.691983px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: 'clamp(6px, 1.5vw, 11.0717px)',
                                marginRight: 'clamp(6px, 1.5vw, 11px)'
                            }}
                        >
                {/* Main content */}
                <div className="flex flex-col" style={{ gap: 'clamp(4px, 1vw, 8.3px)' }}>
                    {/* Stars and time */}
                    <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-row" style={{ gap: 'clamp(1px, 0.3vw, 2.08px)' }}>
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} style={{ width: 'clamp(10px, 2.5vw, 16.61px)', height: 'clamp(10px, 2.5vw, 16.61px)' }} viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#00B67A"/>
                                </svg>
                            ))}
                        </div>
                        <span className="font-['Gilroy-Medium'] text-[#73768C]" style={{ fontSize: 'clamp(5px, 1.2vw, 8.3038px)', lineHeight: 'clamp(7px, 1.6vw, 11px)' }}>
                            5 days ago
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['Gilroy-Bold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                        Amazing live casino experience
                    </h3>

                    {/* Review text */}
                    <p className="font-['Gilroy-Regular'] text-[#C2C5D6]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 2vw, 14px)' }}>
                        The live dealers are professional and the streaming quality is excellent. Best live casino I've tried. Won big on blackjack last night!
                    </p>
                </div>

                {/* User info section */}
                <div className="flex flex-row items-center border-t" style={{ paddingTop: 'clamp(6px, 1.5vw, 11.0717px)', gap: 'clamp(4px, 1vw, 8.3px)', borderTopWidth: '0.691983px', borderTopColor: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="flex justify-center items-center bg-[#CC0EA8]" style={{ width: 'clamp(16px, 4vw, 27.68px)', height: 'clamp(16px, 4vw, 27.68px)', borderRadius: 'clamp(4px, 1vw, 6.91983px)' }}>
                        <span className="font-['Gilroy-ExtraBold'] text-[#000514]" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            LH
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-['Gilroy-SemiBold'] text-white" style={{ fontSize: 'clamp(7px, 1.6vw, 11.0717px)', lineHeight: 'clamp(9px, 2vw, 14px)' }}>
                            Lucas Harris
                        </span>
                        <div className="flex flex-row items-center" style={{ gap: 'clamp(1.5px, 0.4vw, 2.77px)' }}>
                            <svg style={{ width: 'clamp(7px, 1.6vw, 11.07px)', height: 'clamp(7px, 1.6vw, 11.07px)' }} viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="6.5" stroke="#0ECC68" strokeWidth="0.865"/>
                                <path d="M5.5 8L7.5 10L10.5 6" stroke="#0ECC68" strokeWidth="0.692" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-['Gilroy-Medium'] text-[#0ECC68]" style={{ fontSize: 'clamp(6px, 1.4vw, 9.68776px)', lineHeight: 'clamp(8px, 1.8vw, 12px)' }}>
                                Verified review
                            </span>
                        </div>
                    </div>
                </div>
                        </div>
                    </div>
                </div>
            </div>

            <HeroCard
                preserveImagePosition
                className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
                style={{
                    background: 'linear-gradient(77.64deg, rgba(29, 23, 41, 0.4) 2.09%, rgba(14, 204, 104, 0.2) 119.85%), rgba(255, 255, 255, 0.04)'
                }}
                title="Help MYBC Improve"
                caption="Rate Us on TrustPilot"
            description={{
                desktop: "Your feedback is very important to us. Leave your review and get 50 FS. Wager-free!",
                mobile: "Your feedback is very important to us. Leave your review and get 50 FS. Wager-free!"
            }}
            descriptionMaxWidth={{
                mobile: 232
            }}
            footer={
                <Button
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                    className="w-fit h-[40px] !bg-[#0ECC68] data-[hover=true]:!bg-[#0CB85E]"
                    icon={
                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
                            <path d="M10 1.66669L12.575 6.88335L18.3333 7.72502L14.1667 11.7834L15.15 17.5167L10 14.8084L4.85 17.5167L5.83333 11.7834L1.66667 7.72502L7.425 6.88335L10 1.66669Z" fill="#000514"/>
                        </svg>
                    }
                >
                    <span className="flex items-center gap-2">
                        Submit Review & Unlock FS
                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
                            <path d="M7.5 15L12.5 10L7.5 5" stroke="#000514" strokeWidth="1.875" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </span>
                </Button>
            }
            />
        </div>
    );
};

export default TrustpilotCarouselItem;
