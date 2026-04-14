'use client'

import clsx from "clsx";
import {FC, useEffect, useRef, useState} from "react";
import WagerStep from "./WagerStep";
import Wheel, {WheelHandle} from "./Wheel";
import PromoHistory from "./PromoHistory";
import WheelHowItWorks from "./WheelHowItWorks";
import WheelRules from "./WheelRules";
import {getCountdownTime as countdownTimer} from "@/shared/utils/get-countdown-time/get-countdown-time";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {ITicketStatus} from "@/shared/types/interfaces/ticket-status.interface";
import { useTranslations } from "next-intl";

interface Props {
    user: IUser;
    ticketStatus: ITicketStatus;
}

const WheelPage: FC<Props> = ({user, ticketStatus}) => {
    const wheelRef = useRef<WheelHandle | null>(null);
    const t = useTranslations('wheel');

    const amountPerTicket = ticketStatus?.amountPerTicket ?? 500;
    const maxTickets = ticketStatus?.maxTickets ?? 10;
    const [timer, setTimer] = useState<string | null>(null);
    const totalWagered = ticketStatus.totalWageredInPeriod ?? 0;


    const getNextMidnightUTC = () => {
        const now = new Date();
        const tomorrow = new Date(Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate() + 1,
            0, 0, 0, 0
        ));
        return tomorrow.toISOString();
    };
    useEffect(() => {
        setTimer(countdownTimer(getNextMidnightUTC()));

        const interval = setInterval(() => {
            setTimer(countdownTimer(getNextMidnightUTC()));
        }, 1000);

        return () => {
            if (interval) {
                clearInterval(interval);
            }
        };
    }, []);


    return (
        <div
            className={clsx("flex flex-col mt-6 md:mt-11 lg:mt-12 gap-8 lg:gap-12 py-8 lg:py-0")}
        >
            <div className="flex items-center justify-center px-3 md:px-10">
                <div className="max-w-content w-full flex flex-col gap-[24px]">
                    <div className="flex flex-col gap-[24px] md:hidden">
                        <div className="flex flex-col items-center text-center gap-2">
                            <div className="font-gilroy font-bold text-[28px] leading-[24px] text-white">{t('santasWheel')}
                            </div>
                            <div className="font-gilroy font-extrabold text-[20px] leading-[18px] text-[#FBCE04]">{t('winFreespinsEveryday')}
                            </div>
                            <div
                                className="font-gilroy text-[16px] leading-[20px] text-[#ffffffcc] opacity-80 max-w-[300px]">
                                {t('reachFull10x')}
                            </div>
                        </div>

                        <div className="flex flex-col items-center w-full">
                            <div className="w-full rounded-[16px] bg-elevation p-4 flex flex-col gap-[20px]">
                                <div className="flex justify-center">
                                    <Wheel availableTicketsCount={ticketStatus?.currentTickets} ref={wheelRef}
                                           user={user}/>
                                </div>

                                <div
                                    className="flex flex-col mt-[14px] rounded-[16px] bg-elevation-dark w-full p-[12px] gap-[12px] md:gap-[18px] relative overflow-hidden">
                                    {!ticketStatus.hasSpunToday && (
                                        <div
                                            className="flex gap-[4px] absolute right-0 top-0 rounded-bl-[12px] rounded-tr-[16px] bg-[#FBCE0426] px-[8px] py-[4px] font-gilroy font-semibold text-[10px] text-[#FBCE04]">
                                            <div className="w-[68px] text-[12px] ">{timer}</div>
                                            <div className="text-[12px]">{t('beforeReset')}</div>
                                        </div>
                                    )}
                                    <div className="font-gilroy font-bold text-[14px] text-[#ffffff] opacity-90">{t('wagerProgress')}
                                    </div>
                                    <div className='w-full relative'>
                                        {ticketStatus.hasSpunToday && (
                                            <div
                                                className='absolute w-full h-full flex items-center justify-center pb-2 z-10'>
                                                <div
                                                    className='py-4 px-6 rounded-[8px] bg-[#FFFFFF14] backdrop-blur-[10px] isolate flex items-center justify-center'>
                                                    <span
                                                        className='font-gilroy font-medium text-[16px] leading-[20px] text-white'>{t('nextSpinAfter')} <span
                                                        className='font-bold'>{timer}</span></span>
                                                </div>
                                            </div>
                                        )}
                                        <div
                                            className={clsx("flex justify-start sm:justify-between gap-[8px] w-full overflow-x-auto overflow-y-hidden whitespace-nowrap no-scrollbar", {
                                                'opacity-50': ticketStatus.hasSpunToday,
                                                'blur-[3px]': ticketStatus.hasSpunToday,
                                            })}>
                                            {
                                                Array(maxTickets).fill(null).map((_, i) => {
                                                    const amount = amountPerTicket * (i + 1);
                                                    const pending = totalWagered > amount - amountPerTicket;
                                                    const state = totalWagered >= amount ? "completed" : pending ? "pending" : "notStarted";
                                                    return <WagerStep key={i} state={state} amount={amount.toString()}
                                                                      amountPerTicket={amountPerTicket}
                                                                      progress={pending ? state == 'completed' ? undefined : totalWagered : undefined}/>;
                                                })
                                            }
                                        </div>
                                    </div>
                                </div>

                                <PromoHistory
                                    className="mt-2 bg-elevation  rounded-[16px]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Desktop layout */}
                    <div className="hidden md:flex md:flex-col gap-[24px]">
                        <div
                            className="bg-elevation backdrop-blur-[16px] md:backdrop-blur-[0] md:bg-[transparent] rounded-[16px] p-[24px] md:p-0 gap-4 flex flex-col">
                            <div className="flex flex-col">
                                <div className="flex flex-col">
                                    <div
                                        className="flex justify-start font-gilroy font-extrabold text-[28px] md:text-[48px] lg:text-[44px] xl:text-[40px] min-[1440px]:text-[42px] 2xl:text-[48px] text-[#F9F9F9] uppercase leading-[26px] md:leading-[48px] lg:leading-[46px] xl:leading-[44px] min-[1440px]:leading-[46px] 2xl:leading-[48px]">{t('santasWheel')}
                                    </div>
                                    <div
                                        className="flex justify-start font-gilroy font-extrabold text-[20px] md:text-[48px] lg:text-[44px] xl:text-[40px] min-[1440px]:text-[42px] 2xl:text-[48px] text-[#FBCE04] uppercase leading-[26px] md:leading-[48px] lg:leading-[46px] xl:leading-[44px] min-[1440px]:leading-[46px] 2xl:leading-[48px]">{t('winFreespinsEveryday')}
                                    </div>
                                    <div
                                        className={clsx("flex pb-4 text-center  font-gilroy  text-[12px] md:text-[16px]  leading-[16px] md:leading-[20px] text-[#ffffffcc] opacity-80", {
                                            "lg:text-[12px]": true,
                                            "2xl:text-[16px]": true
                                        })}>{t('wheelDescription')}
                                    </div>
                                </div>
                                <div className="flex flex-col items-center justify-between">

                                </div>
                                <div
                                    className="flex flex-col gap-[20px] md:gap-[28px] xl:gap-[16px] md:flex-col xl:flex-row w-full rounded-[16px] bg-elevation p-[20px]">
                                    <div
                                        className="flex-1 min-w-0 flex flex-col justify-center items-center order-[2] md:order-[0]">
                                        <Wheel availableTicketsCount={ticketStatus?.currentTickets} ref={wheelRef}
                                               user={user}/>
                                    </div>
                                    <div
                                        className="flex-1 min-w-0 flex flex-col gap-[24px] relative items-start rounded-[16px] bg-elevation-dark p-[16px]">
                                        {!ticketStatus.hasSpunToday && (
                                            <div
                                                className="flex gap-[4px] absolute right-0 top-0  rounded-bl-[12px] rounded-tr-[16px] bg-[#FBCE0426] px-[10px] py-[4px] lg:px-[12px] lg:py-[4.5px] font-gilroy font-semibold text-[11px] lg:text-[12px] text-[#FBCE04]">
                                                <div className="w-[65px]">{timer}</div>
                                                <div className="pl-1">{t('beforeReset')}</div>
                                            </div>
                                        )}
                                        <div className="flex flex-col w-full min-w-0 gap-[16px] md:gap-[18px]">
                                            <div
                                                className="font-gilroy font-bold text-[16px] text-[#ffffff] opacity-80">{t('wagerProgress')}
                                            </div>
                                            <div className='w-full relative'>
                                                {ticketStatus.hasSpunToday && (
                                                    <div
                                                        className='absolute w-full h-full flex items-center justify-center pb-6 z-10'>
                                                        <div
                                                            className='py-4 px-6 rounded-[8px] bg-[#FFFFFF14] backdrop-blur-[10px] isolate flex items-center justify-center'>
                                                    <span
                                                        className='font-gilroy font-medium text-[16px] leading-[20px] text-white'>{t('nextSpinAfter')} <span
                                                        className='font-bold'>{timer}</span></span>
                                                        </div>
                                                    </div>
                                                )}
                                                <div
                                                    className={clsx('flex justify-start md:justify-between gap-[10px] sm:gap-[12px] lg:gap-[16px] 2xl:gap-[20px] w-full min-w-0 overflow-x-auto overflow-y-hidden whitespace-nowrap no-scrollbar', {
                                                        'opacity-50': ticketStatus.hasSpunToday,
                                                        'blur-[3px]': ticketStatus.hasSpunToday,
                                                    })}>
                                                    {
                                                        Array(maxTickets).fill(null).map((_, i) => {
                                                            const amount = amountPerTicket * (i + 1);
                                                            const pending = totalWagered > amount - amountPerTicket;
                                                            const state = totalWagered >= amount ? "completed" : pending ? "pending" : "notStarted";
                                                            return <WagerStep key={i} state={state}
                                                                              amount={amount.toString()}
                                                                              amountPerTicket={amountPerTicket}
                                                                              progress={pending ? state == 'completed' ? undefined : totalWagered : undefined}/>;
                                                        })
                                                    }
                                                </div>
                                            </div>
                                            <div
                                                className="font-gilroy font-medium text-[16px] md:text-[16px] md:leading-[20px] text-[#ffffff] opacity-80">{t('betInSlots')}
                                            </div>
                                        </div>
                                        <PromoHistory className="hidden md:flex w-full "/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col justfy-start items-start gap-3 w-full">
                        <div className="flex flex-col lg:flex-row items-start gap-3 w-full">
                            <WheelHowItWorks/>
                            <WheelRules/>
                        </div>
                        <div className="flex items-center gap-3 w-full"/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WheelPage;