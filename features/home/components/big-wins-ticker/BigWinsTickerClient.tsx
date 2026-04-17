"use client";
import { FC, useEffect, useState } from "react";
import { IRecentBigWin } from "@/types/recent-big-win";
import { useWebsocket } from "@/hooks/use-websocket";
import { useViewport } from "@/hooks/use-viewport";
import { SOCKET_ACTIONS } from "@/config";
import { useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import BigWinCard from "./BigWinCard";

type Tab = "bigWins" | "lastWins";

interface Props {
  initialWins: IRecentBigWin[];
}

const BigWinsTickerClient: FC<Props> = ({ initialWins }) => {
  const t = useTranslations("home");
  const { subscribeEvent, addListener } = useWebsocket();
  const [wins, setWins] = useState<IRecentBigWin[]>(initialWins);
  const [activeTab, setActiveTab] = useState<Tab>("bigWins");
  const { isMobile } = useViewport();
  const rowCount = isMobile ? 3 : 2;
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });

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

  return (
    <div className="flex flex-col gap-4 md:gap-[18px] w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 md:px-0 md:pr-[18px]">
        <div className="flex items-center gap-2 md:gap-3">
          <svg
            width="19"
            height="18"
            viewBox="0 0 19 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 md:w-[21px] md:h-[20px]"
          >
            <path
              d="M9.5 0L11.6329 6.56434H18.535L12.9511 10.6213L15.0839 17.1857L9.5 13.1287L3.91606 17.1857L6.04892 10.6213L0.464963 6.56434H7.36712L9.5 0Z"
              fill="#F5A623"
            />
          </svg>
          <h2 className="font-alexandria font-semibold text-[18px] leading-[27px] md:text-[22px] md:leading-[30px] text-white whitespace-nowrap">
            {t("bigWins")}
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-[#1F2432] border border-[#C6D0FF1A] rounded-[20px] md:rounded-full p-1">
          {(["bigWins", "lastWins"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 py-1 rounded-full font-montserrat font-semibold whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "bg-[#363D54] text-white text-[12.8px] leading-[17.92px] md:text-[14px] md:leading-[21px]"
                  : "text-[#C6D0FFB3] md:text-white/[0.67] text-[12.8px] leading-[17.92px]"
              }`}
            >
              {t(tab)}
            </button>
          ))}
        </div>
      </div>

      {/* Draggable columns: 3 rows mobile, 2 rows desktop */}
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-3 md:gap-4 pl-3 md:pl-0 md:pr-[18px]">
            {(() => {
              const columns: IRecentBigWin[][] = [];
              for (let i = 0; i < wins.length; i += rowCount) {
                columns.push(wins.slice(i, i + rowCount));
              }
              return columns.map((col, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-3 md:gap-4 shrink-0">
                  {col.map((win) => (
                    <BigWinCard key={win.id} win={win} />
                  ))}
                </div>
              ));
            })()}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[53px] bg-gradient-to-l from-[#151822]/50 to-transparent" />
      </div>
    </div>
  );
};

export default BigWinsTickerClient;
