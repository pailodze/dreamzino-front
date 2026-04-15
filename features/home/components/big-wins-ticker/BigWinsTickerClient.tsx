"use client";
import {FC, useEffect, useMemo, useState} from "react";
import {IRecentBigWin} from "@/types/recent-big-win";
import {useWebsocket} from "@/hooks/use-websocket";
import {SOCKET_ACTIONS} from "@/config";
import BigWinRow from "./BigWinRow";

interface Props {
    initialWins: IRecentBigWin[];
}

const BigWinsTickerClient: FC<Props> = ({initialWins}) => {
    const {subscribeEvent, addListener} = useWebsocket();
    const [wins, setWins] = useState<IRecentBigWin[]>(initialWins);

    useEffect(() => {
        subscribeEvent(SOCKET_ACTIONS.Subscribe, SOCKET_ACTIONS.RecentBigWins);
    }, [subscribeEvent]);

    useEffect(() => {
        addListener({
            id: 4001,
            action: SOCKET_ACTIONS.RecentBigWins,
            update: (data) => {
                const incoming: IRecentBigWin = data.data;
                setWins((prev) => {
                    if (prev.some((w) => w.id === incoming.id)) return prev;
                    return [incoming, ...prev.slice(0, -1)];
                });
            },
        });
    }, [addListener]);

    const rows = useMemo(() => {
        if (wins.length === 0) return [];
        const chunkSize = Math.max(1, Math.ceil(wins.length / 3));
        return [
            wins.slice(0, chunkSize),
            wins.slice(chunkSize, chunkSize * 2),
            wins.slice(chunkSize * 2),
        ].filter((row) => row.length > 0);
    }, [wins]);

    return (
        <div className="flex flex-col gap-2">
            {rows.map((row, idx) => (
                <BigWinRow
                    key={idx}
                    wins={row}
                    direction={idx % 2 === 0 ? "backward" : "forward"}
                    speed={1 + idx * 0.3}
                />
            ))}
        </div>
    );
};

export default BigWinsTickerClient;
