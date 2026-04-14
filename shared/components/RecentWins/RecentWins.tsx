'use client'
import { IRecentBigWin } from "@/shared/types/interfaces/recent-big-win.interface";
import { FC, useEffect, useState } from "react";
import RecentWinItem from "./components/RecentWinItem";
import RecentWinIcon from "../Icons/RecentWinIcon";
import { useWebsocket } from "@/shared/hooks/use-websocket/use-websocket";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

interface Props {
    recentBigWins: IRecentBigWin[];
}

const RecentWins: FC<Props> = (props) => {
    const t = useTranslations('games');
    const { subscribeEvent, addListener } = useWebsocket();
    const [recentBigWins, setRecentBigWins] = useState<IRecentBigWin[]>(props.recentBigWins);

    useEffect(() => {
        setRecentBigWins(props.recentBigWins);
    }, [props.recentBigWins]);

    useEffect(() => {
        subscribeEvent('SUBSCRIBE', 'RECENT_BIG_WINS');
    }, [subscribeEvent]);

    useEffect(() => {
        addListener({
            id: 2,
            action: 'RECENT_BIG_WINS',
            update: (data) => {
                const newBigWin: IRecentBigWin = data.data;
                setRecentBigWins((prevState) => {
                    if (prevState.some(item => item.id === newBigWin.id)) {
                        return prevState;
                    }
                    const values = [newBigWin, ...prevState.slice(0, -1)];
                    return values;
                });
            },
        });
    }, [addListener]);

    return (
        <div className="flex flex-col gap-3 items-start justify-center w-full">
            <div className="flex items-center gap-2">
                <RecentWinIcon />
                <h2 className="text-[20px] font-bold text-white">{t('recentBigWins')}</h2>
            </div>

            <div className="overflow-hidden w-full">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                    <AnimatePresence initial={false} mode="sync">
                        {(recentBigWins ?? []).map((bigWin, index) => (
                            <motion.div
                                key={bigWin.id}
                                initial={index === 0 ? { opacity: 0, scale: 0.95 } : false}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{
                                    opacity: { duration: 0.4, ease: "easeOut" },
                                    scale: { duration: 0.4, ease: "easeOut" }
                                }}
                                className="flex-shrink-0 w-[33.3%] md:w-[12.5%] lg:w-[10%]"
                            >
                                <RecentWinItem
                                    gameImage={bigWin.gameImageUrl}
                                    multiplier={bigWin.multiplier.toString()}
                                    username={bigWin.username}
                                    betAmount={bigWin.betAmountInUsd}
                                    winAmount={bigWin.winAmountInUsd}
                                    gameSlug={bigWin.gameSlug}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}

export default RecentWins;