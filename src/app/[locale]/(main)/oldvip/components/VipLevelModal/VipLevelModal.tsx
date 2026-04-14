"use client";

import { FC, useState } from "react";
import Image from "next/image";
import Dialog from "@/shared/components/Dialogs/Dialog";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";

interface VipLevel {
  level: number;
  requiredXP: number;
}

interface RankData {
  id: string;
  name: string;
  range: string;
  color: string;
  imageSrc: string;
  levels: VipLevel[];
}

// VIP ranks data with levels
const RANKS_DATA: RankData[] = [
  {
    id: "bronze",
    name: "Bronze VIP",
    range: "2-7",
    color: "#CD7F32",
    imageSrc: "/images/vip/bronze.png",
    levels: [
      { level: 2, requiredXP: 100 },
      { level: 3, requiredXP: 200 },
      { level: 4, requiredXP: 1000 },
      { level: 5, requiredXP: 2000 },
      { level: 6, requiredXP: 3000 },
      { level: 7, requiredXP: 4000 },
    ],
  },
  {
    id: "silver",
    name: "Silver VIP",
    range: "8-21",
    color: "#C0C0C0",
    imageSrc: "/images/vip/silver.png",
    levels: [
      { level: 8, requiredXP: 5000 },
      { level: 9, requiredXP: 6000 },
      { level: 10, requiredXP: 8000 },
      { level: 11, requiredXP: 10000 },
      { level: 12, requiredXP: 12000 },
      { level: 13, requiredXP: 15000 },
      { level: 14, requiredXP: 18000 },
      { level: 15, requiredXP: 21000 },
      { level: 16, requiredXP: 25000 },
      { level: 17, requiredXP: 30000 },
      { level: 18, requiredXP: 35000 },
      { level: 19, requiredXP: 40000 },
      { level: 20, requiredXP: 45000 },
      { level: 21, requiredXP: 50000 },
    ],
  },
  {
    id: "gold",
    name: "Gold VIP",
    range: "22-37",
    color: "#FFD700",
    imageSrc: "/images/vip/gold.png",
    levels: [
      { level: 22, requiredXP: 60000 },
      { level: 23, requiredXP: 70000 },
      { level: 24, requiredXP: 80000 },
      { level: 25, requiredXP: 90000 },
      { level: 26, requiredXP: 100000 },
      { level: 27, requiredXP: 120000 },
      { level: 28, requiredXP: 140000 },
      { level: 29, requiredXP: 160000 },
      { level: 30, requiredXP: 180000 },
      { level: 31, requiredXP: 200000 },
      { level: 32, requiredXP: 225000 },
      { level: 33, requiredXP: 250000 },
      { level: 34, requiredXP: 275000 },
      { level: 35, requiredXP: 300000 },
      { level: 36, requiredXP: 350000 },
      { level: 37, requiredXP: 400000 },
    ],
  },
  {
    id: "platinum",
    name: "Platinum VIP",
    range: "38-55",
    color: "#E91E63",
    imageSrc: "/images/vip/platinum.png",
    levels: [
      { level: 38, requiredXP: 450000 },
      { level: 39, requiredXP: 500000 },
      { level: 40, requiredXP: 550000 },
      { level: 41, requiredXP: 600000 },
      { level: 42, requiredXP: 650000 },
      { level: 43, requiredXP: 700000 },
      { level: 44, requiredXP: 750000 },
      { level: 45, requiredXP: 800000 },
      { level: 46, requiredXP: 850000 },
      { level: 47, requiredXP: 900000 },
      { level: 48, requiredXP: 950000 },
      { level: 49, requiredXP: 1000000 },
      { level: 50, requiredXP: 1100000 },
      { level: 51, requiredXP: 1200000 },
      { level: 52, requiredXP: 1300000 },
      { level: 53, requiredXP: 1400000 },
      { level: 54, requiredXP: 1500000 },
      { level: 55, requiredXP: 1600000 },
    ],
  },
  {
    id: "diamond",
    name: "Diamond VIP",
    range: "56-67",
    color: "#2196F3",
    imageSrc: "/images/vip/diamond.png",
    levels: [
      { level: 56, requiredXP: 1700000 },
      { level: 57, requiredXP: 1800000 },
      { level: 58, requiredXP: 1900000 },
      { level: 59, requiredXP: 2000000 },
      { level: 60, requiredXP: 2200000 },
      { level: 61, requiredXP: 2400000 },
      { level: 62, requiredXP: 2600000 },
      { level: 63, requiredXP: 2800000 },
      { level: 64, requiredXP: 3000000 },
      { level: 65, requiredXP: 3300000 },
      { level: 66, requiredXP: 3600000 },
      { level: 67, requiredXP: 4000000 },
    ],
  },
];

const VipLevelModal: FC<IDialogProps> = (props) => {
  const [openAccordions, setOpenAccordions] = useState<string[]>(
    RANKS_DATA[0]?.id ? [RANKS_DATA[0].id] : []
  );

  const toggleAccordion = (rankId: string) => {
    setOpenAccordions((prev) => (prev[0] === rankId ? [] : [rankId]));
  };

  return (
    <Dialog
      id={props.id}
      isOpen={props.isOpen}
      title="VIP Level System"
      className="max-w-[672px] w-full"
      headerOverlay
      bodyClassName="no-scrollbar overflow-y-auto max-h-[calc(100dvh-160px)]"
    >
      <div className="flex flex-col justify-center items-stretch p-0 md:p-0 gap-4 font-gilroy">
        {/* XP Calculation Info */}
        <div className="rounded-xl p-3 md:p-3 bg-[#14090080]">
          <h3 className="text-white mb-2 font-gilroy font-bold text-[18px] leading-6">
            XP Calculation:
          </h3>
          <p className="text-white/70 font-gilroy text-[14px] leading-5">
            XP for originals, slots, and live Casino is based on wager and houseedge (max 2%) $1 wager counts 1XP , Racing/lottery/trading count 1x, Sports count 2x
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-1.5">
          {RANKS_DATA.map((rank) => {
            const isOpen = openAccordions.includes(rank.id);

            return (
              <div
                key={rank.id}
                className="rounded-xl overflow-hidden bg-[#1409000D]"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleAccordion(rank.id)}
                  className="w-full flex items-center bg-[#1409000D] justify-between p-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center">
                      <Image
                        src={rank.imageSrc}
                        alt={rank.name} 
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <span className="text-white font-gilroy  text-[18px] leading-6">
                      {rank.name} {rank.range}
                    </span>
                  </div>
                  <svg
                    className={`w-5 h-5 text-white/70 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="border-white/10">
                    {/* Table Header */}
                    <div className="grid grid-cols-2 bg-[#1409000D] px-3 py-3 border-b border-white/10">
                      <span className="text-white/60 font-gilroy text-[14px] leading-[18px]">
                        Level
                      </span>
                      <span className="text-white/60 text-right font-gilroy text-[14px] leading-[18px]">
                        Required XP
                      </span>
                    </div>

                    {/* Level Rows */}
                    <div className="max-h-[264px] overflow-y-auto no-scrollbar">
                      {rank.levels.map((levelData, index) => (
                        <div
                          key={levelData.level}
                          className={`grid grid-cols-2 px-3 py-3 ${
                            index % 2 === 0 ? "bg-[#14090080]" : "bg-[#1409000D]"
                          } ${
                            index !== rank.levels.length - 1
                              ? "border-b border-white/5"
                              : ""
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 flex items-center justify-center">
                              <Image
                                src={rank.imageSrc}
                                alt={`VIP ${levelData.level}`}
                                width={24}
                                height={24}
                                className="object-contain"
                              />
                            </div>
                            <span className="text-white font-gilroy text-[16px] leading-6">
                              VIP {String(levelData.level).padStart(2, "0")}
                            </span>
                          </div>
                          <span className="text-white text-right font-gilroy text-[16px] leading-6">
                            {levelData.requiredXP.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Dialog>
  );
}
;

export default VipLevelModal;
