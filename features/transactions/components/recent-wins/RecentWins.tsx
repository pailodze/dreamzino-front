'use client'
import { IRecentBigWin } from "@/types/recent-big-win";
import { FC, useEffect, useState } from "react";
import RecentWinItem from "./RecentWinItem";
import RecentWinIcon from "@/components/ui/icons/RecentWinIcon";
import { useWebsocket } from "@/hooks/use-websocket";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { SOCKET_ACTIONS } from "@/config";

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
        subscribeEvent(SOCKET_ACTIONS.Subscribe, SOCKET_ACTIONS.RecentBigWins);
    }, [subscribeEvent]);

    useEffect(() => {
        addListener({
            id: 2,
            action: SOCKET_ACTIONS.RecentBigWins,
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