"use client";
import {FC, useMemo} from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {IRecentBigWin} from "@/types/recent-big-win";
import BigWinItem from "./BigWinItem";

interface Props {
    wins: IRecentBigWin[];
    direction?: "forward" | "backward";
    speed?: number;
}

const BigWinRow: FC<Props> = ({wins, direction = "backward", speed = 1}) => {
    const [emblaRef] = useEmblaCarousel(
        {
            loop: true,
            dragFree: true,
            align: "start",
            slidesToScroll: 1,
            containScroll: false,
        },
        [
            AutoScroll({
                playOnInit: true,
                speed,
                direction,
                stopOnInteraction: false,
            }),
        ],
    );

    const items = useMemo(() => (wins.length < 4 ? [...wins, ...wins, ...wins, ...wins] : [...wins, ...wins]), [wins]);

    return (
        <div ref={emblaRef} className="overflow-hidden w-full">
            <div className="flex gap-3">
                {items.map((win, idx) => (
                    <div key={`${win.id}-${idx}`} className="flex-shrink-0 w-[292px]">
                        <BigWinItem win={win} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BigWinRow;
