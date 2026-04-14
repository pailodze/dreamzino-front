import { formatCurrency } from "@/shared/helpers/format-currency";
import { useEffect, useRef } from "react";

type Props = {
    state: 'completed' | 'pending' | 'notStarted';
    amount: string | number;
    amountPerTicket: number;
    progress?: string | number;
}

const colors = {
    completed: {
        background: "linear-gradient(180deg, rgba(7, 102, 52, 0) 0%, rgba(14, 204, 104, 0.2) 100%)",
        color: "#0ECC68",
    },
    pending: {
        background: "linear-gradient(180deg, rgba(149, 122, 2, 0) 0%, rgba(251, 206, 4, 0.2) 100%)",
        color: "#FBCE04",
    },
    notStarted: {
        background: "",
        color: "rgba(255, 255, 255, 0.6)",
    }
}


export default function WagerStep({ state, progress, amount, amountPerTicket }: Props) {
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (state === 'pending' && elementRef.current) {
            requestAnimationFrame(() => {
                if (!elementRef.current) return;
                const element = elementRef.current;
                const parent = element.parentElement;

                if (parent) {
                    const elementLeft = element.offsetLeft;
                    const elementWidth = element.offsetWidth;
                    const parentWidth = parent.offsetWidth;

                    // Calculate scroll position to center the element
                    const scrollLeft = elementLeft - (parentWidth / 2) + (elementWidth / 2);

                    parent.scrollTo({ left: scrollLeft, behavior: 'smooth' });
                }
            });
        }
    }, [state]);

    const width = state === 'completed' ? '100%' : progress ? `${(Number(progress) / Number(amount)) * 100}%` : '0%';

    return (
    <div ref={elementRef} className="w-[52px] md:w-[62px] flex flex-col gap-[10px] md:gap-[14px] flex-shrink-0">
        <div>
            <div className="flex justify-center items-center h-[28px] md:h-[34px] font-gilroy font-semibold text-[12px] md:text-[16px] leading-[16px] md:leading-[20px]"
                style={{ background: colors[state].background, color: colors[state].color }}>
                {formatCurrency(Number(amount), 'usd', 'en-US', '1.0-0')}
            </div>
            <div className="h-[2px] md:h-[3px] bg-[#888888]">
                <div className="h-full" style={{ background: state === 'completed' ? '#0ECC68' : '#FBCE04', width }}></div>
            </div>
        </div>
        <div className="flex justify-center items-center">
            {
                progress ? (
                        <div className="text-primary font-semibold text-[12px] md:text-[16px] leading-[14px] md:leading-[16px]">{
                            formatCurrency(Number(progress), 'usd', 'en-US', '1.0-0')}
                        </div>
                ) : (
                    <div style={{ color: colors[state].color }}
                     className={`font-semibold text-[12px] md:text-base leading-[14px] md:leading-6 whitespace-nowrap text-center`}>
                        {Math.floor(Number(amount) / amountPerTicket)}x
                    </div>
                )
            }
        </div>
    </div>
    )
}