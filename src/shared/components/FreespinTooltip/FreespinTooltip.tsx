"use client";
import {FC} from "react";
import Image from "next/image";
import useFreespinTooltipStore from "@/shared/stores/freespin-tooltip.store";
import {markNotificationAsRead} from "@/shared/actions/notification.actions";
import {mutate} from "swr";
import {Link} from "@/i18n/navigation";
import clsx from "clsx";
import {motion, AnimatePresence} from "framer-motion";
import {usePathname} from "next/navigation";

interface Props {
    position?: "above" | "below";
}

const FreespinTooltip: FC<Props> = ({ position = "above" }) => {
    const {tooltip, clearFreespinTooltip} = useFreespinTooltipStore();
    const pathname = usePathname();
    const isGamePage = pathname.includes("/game/");

    const handleClick = async () => {
        if (!tooltip) return;
        clearFreespinTooltip();
        await markNotificationAsRead(tooltip.notificationId);
        await mutate("user/notifications?size=20");
    };

    const isBelow = position === "below";

    const arrow = (
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" className={isBelow ? 'rotate-180' : ''}>
            <path d="M11.4844 0.0996094L7.84668 6.40039C6.92284 7.99981 4.61428 7.99981 3.69043 6.40039L0.0527344 0.0996094C0.0338064 0.0668145 0.0171937 0.0331102 0 0H11.5371C11.5199 0.0331102 11.5033 0.0668144 11.4844 0.0996094Z" fill="#08713A"/>
        </svg>
    );

    const bubble = (
        <div
            className="bg-[linear-gradient(180deg,#0ECC68_0%,#076634_100%)] rounded-[8px] p-2 flex items-center gap-[6px] w-full shadow-[0_0_12px_rgba(14,204,104,0.4)]"
            onClick={handleClick}>
            <div className='w-[38px] h-[38px] rounded-[6px] relative border-[3px] border-[#FFFFFF33] overflow-hidden'>
                {tooltip && <Image src={tooltip.gameImage} alt={tooltip.gameSlug} fill/>}
            </div>
            <span className='font-gilroy font-bold text-[14px] leading-[22px] text-white'>{tooltip?.freespinCount} FS</span>
        </div>
    );

    return (
        <AnimatePresence>
            {tooltip && !isGamePage && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.6, y: isBelow ? -10 : 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.6, y: isBelow ? -10 : 10 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={clsx(
                        'flex flex-col items-center absolute left-1/2 -translate-x-1/2 z-[10000] w-[98px]',
                        isBelow ? 'top-full mt-2' : 'top-[-66px]'
                    )}
                >
                    <Link
                        href={`/game/${tooltip.gameSlug}`}
                        className="flex flex-col items-center cursor-pointer w-full"
                    >
                        {isBelow ? <>{arrow}{bubble}</> : <>{bubble}{arrow}</>}
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FreespinTooltip;
