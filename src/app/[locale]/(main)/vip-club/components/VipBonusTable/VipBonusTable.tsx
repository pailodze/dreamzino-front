"use client";

import { useRef, useMemo } from "react";
import { IData } from "@/shared/types/interfaces/data.interface";
import { IVipLevel } from "@/shared/types/interfaces/vip-level.interface";
import tableData from "./vipTableData.json";
import { getCdnUrl } from "@/lib/cdn-url";

interface VipLevel {
  id: string;
  number: number;
  name: string;
  pointsRange: string;
  character: string;
  backgroundColor: string;
}

interface Bonus {
  name: string;
  icon: string;
  levels: {
    [key: string]: string | null;
  };
}

interface VipBonusTableProps {
  userLevel: IData<IVipLevel>;
}

const getOrbImage = (orbType: string | null) => {
  if (!orbType) return null;
  return getCdnUrl(`/images/vip/table/${orbType}.png`);
};

export default function VipBonusTable({ userLevel }: VipBonusTableProps) {
  const levels = tableData.levels as VipLevel[];
  const bonuses = tableData.bonuses as Bonus[];

  // Reorder levels to put user's current level first
  const orderedLevels = useMemo(() => {
    if (!userLevel?.data?.level?.number) {
      return levels;
    }

    const userLevelNumber = userLevel.data.level.number;
    const userLevelIndex = levels.findIndex(
      (level) => level.number === userLevelNumber
    );

    if (userLevelIndex === -1 || userLevelIndex === 0) {
      return levels;
    }

    // Move user's level to first position
    const reordered = [...levels];
    const [userLevelData] = reordered.splice(userLevelIndex, 1);
    reordered.unshift(userLevelData);

    return reordered;
  }, [userLevel, levels]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Title */}
      <div className="flex items-center justify-center md:justify-start">
        <h2 className="font-gilroy font-bold text-[32px] leading-[36px] text-white">
          Exclusive <span className="text-[#fbce04]">VIP Bonus</span>
        </h2>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block w-full">
        <div className="flex flex-col w-full">
          {/* Header Row */}
          <div className="bg-[#363443] flex items-end px-6 py-0 rounded-t-xl">
            <div className="w-[300px] shrink-0">
              <div className="flex flex-col gap-0.5 items-start justify-center py-2">
                <p className="font-gilroy font-medium text-lg leading-5 text-white">
                  Bonus Type
                </p>
                <p className="font-gilroy font-medium text-xs leading-5 text-[#c2c5d6]">
                  Points
                </p>
              </div>
            </div>

            {/* Level Headers */}
            <div className="flex flex-1">
              {orderedLevels.map((level, index) => (
                <div
                  key={level.id}
                  className="flex flex-col gap-1 items-center justify-center flex-1 py-2"
                  style={{
                    backgroundColor: index === 0 ? level.backgroundColor : "transparent",
                    borderBottom: "1px solid rgba(0,0,0,0.1)",
                  }}
                >
                  {/* Character Image */}
                  <div className="h-[70px] w-full relative flex items-end justify-center overflow-visible">
                    <div className="relative w-[130px] h-[194px] -mt-[10px]">
                      <div className="absolute inset-0 overflow-hidden">
                        <img
                          alt={level.name}
                          className="absolute inset-x-0 bottom-0 w-full h-[194px] object-contain"
                          src={getCdnUrl(level.character)}
                        />
                      </div>
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(to bottom, rgba(${
                            index === 0 ? "74,66,61" : "54,52,67"
                          },0) 63.053%, ${
                            index === 0 ? "#4a423d" : "#363443"
                          } 97.428%)`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Level Info */}
                  <div className="flex flex-col gap-0.5 items-center text-center">
                    <p className="font-gilroy font-semibold text-xl leading-5 text-white">
                      {level.name}
                    </p>
                    <p className="font-gilroy font-medium text-xs leading-5 text-[#c2c5d6]">
                      {level.pointsRange}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Body - Bonus Rows */}
          <div className="bg-elevation flex px-6 py-0 rounded-b-xl">
            {/* Left Column - Bonus Names */}
            <div className="flex flex-col w-[300px] shrink-0">
              {bonuses.map((bonus, index) => (
                <div
                  key={index}
                  className="flex items-center h-[88px]"
                >
                  <div className="flex gap-3 items-center flex-1">
                    <img
                      alt={bonus.name}
                      className="w-9 h-9 object-cover"
                      src={getCdnUrl(bonus.icon)}
                    />
                    <p className="font-gilroy font-medium text-base leading-6 text-white">
                      {bonus.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Columns - Orbs */}
            <div className="flex flex-1">
              {orderedLevels.map((level, levelIndex) => (
                <div key={level.id} className="flex flex-col flex-1">
                  {bonuses.map((bonus, bonusIndex) => {
                    const orbType = bonus.levels[level.id];
                    const isFirstColumn = levelIndex === 0;

                    return (
                      <div
                        key={bonusIndex}
                        className={`h-[88px] relative border-b border-[rgba(0,0,0,0.1)] ${
                          isFirstColumn ? "bg-[rgba(251,206,4,0.1)]" : ""
                        }`}
                      >
                        {orbType ? (
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9">
                            <img
                              alt=""
                              className="w-full h-full object-contain"
                              src={getOrbImage(orbType)!}
                            />
                          </div>
                        ) : (
                          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-gilroy font-medium text-sm leading-[18px] text-white">
                            ---
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Table */}
      <div className="md:hidden w-full px-4">
        <div className="bg-elevation flex flex-col rounded-t-2xl overflow-hidden relative">
          {/* Scrollable Container */}
          <div className="overflow-x-auto scrollbar-hide" ref={scrollContainerRef}>
            <div className="inline-block">
              {/* Header */}
              <div className="backdrop-blur-[10px] bg-[#363443] flex rounded-t-2xl border-b border-[rgba(0,0,0,0.1)] relative">
                {/* First Level Column (User's Level - Sticky) */}
                <div className="sticky left-0 z-30 flex flex-col w-[120px] shrink-0 bg-[#4a433d] border-b border-[rgba(0,0,0,0.1)]">
                  <div className="flex flex-col gap-1 items-center justify-center py-2 h-[132px]">
                    {/* Character Image */}
                    <div className="h-[70px] w-full relative flex items-end justify-center overflow-visible">
                      <div className="relative w-[96px] h-[144px] top-[70px]">
                        <div className="absolute inset-0 overflow-hidden">
                          <img
                            alt={orderedLevels[0].name}
                            className="absolute w-full h-full object-contain"
                            src={getCdnUrl(orderedLevels[0].character)}
                          />
                        </div>
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(to bottom, rgba(74,66,61,0) 63.053%, #4a423d 97.428%)`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Level Info */}
                    <div className="flex flex-col gap-0.5 items-center text-center relative z-50">
                      <p className="font-gilroy font-semibold text-base leading-5 text-white">
                        {orderedLevels[0].name}
                      </p>
                      <p className="font-gilroy font-medium text-[11px] leading-5 text-[#c2c5d6]">
                        {orderedLevels[0].pointsRange}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Other Level Columns */}
                <div className="flex">
                  {orderedLevels.slice(1).map((level) => (
                    <div
                      key={level.id}
                      className="flex flex-col w-[120px] shrink-0"
                    >
                      <div className="flex flex-col gap-1 items-center justify-center py-2 h-[132px] px-[60px]">
                        {/* Character Image */}
                        <div className="h-[70px] w-[80px] relative flex items-end justify-center overflow-visible">
                          <div className="relative w-[77.938px] h-[144px] top-[70px]">
                            <div className="absolute inset-0 overflow-hidden">
                              <img
                                alt={level.name}
                                className="absolute w-full h-full object-contain"
                                src={getCdnUrl(level.character)}
                              />
                            </div>
                            <div
                              className="absolute inset-0"
                              style={{
                                background: `linear-gradient(to bottom, rgba(54,52,67,0) 63.053%, #363443 97.428%)`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Level Info */}
                        <div className="flex flex-col gap-0.5 items-center text-center relative z-10">
                          <p className="font-gilroy font-semibold text-base leading-5 text-white whitespace-nowrap w-[131px]">
                            {level.name}
                          </p>
                          <p className="font-gilroy font-medium text-[11px] leading-5 text-[#c2c5d6]">
                            {level.pointsRange}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Body Rows */}
              <div className="flex flex-col relative">
                {bonuses.map((bonus, rowIndex) => (
                  <div key={rowIndex} className="relative">
                    {/* Bonus Name Row - Background */}
                    <div className="bg-[rgba(0,5,20,0.35)] backdrop-blur min-w-full">
                      <div className="sticky left-0 z-20 flex gap-3 items-center px-4 py-3 w-max">
                        <img
                          alt={bonus.name}
                          className="w-6 h-6 object-cover"
                          src={getCdnUrl(bonus.icon)}
                        />
                        <p className="font-gilroy font-medium text-xs leading-4 text-white whitespace-nowrap">
                          {bonus.name}
                        </p>
                      </div>
                    </div>

                    {/* Orbs Row */}
                    <div className="flex items-center h-10">
                      {/* First Level Column (User's Level - Sticky) */}
                      <div className="sticky left-0 z-30 w-[120px] shrink-0 h-full relative bg-[#312923] border-b border-elevation">
                        {bonus.levels[orderedLevels[0].id] ? (
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6">
                            <img
                              alt=""
                              className="w-full h-full object-contain"
                              src={getOrbImage(bonus.levels[orderedLevels[0].id])!}
                            />
                          </div>
                        ) : (
                          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-gilroy font-medium text-sm leading-[18px] text-white">
                            ---
                          </p>
                        )}
                      </div>

                      {/* Other Level Columns */}
                      <div className="flex">
                        {orderedLevels.slice(1).map((level) => {
                          const orbType = bonus.levels[level.id];
                          return (
                            <div key={level.id} className="w-[120px] shrink-0 h-10 relative border-b border-[rgba(0,0,0,0.1)]">
                              {orbType ? (
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6">
                                  <img
                                    alt=""
                                    className="w-full h-full object-contain"
                                    src={getOrbImage(orbType)!}
                                  />
                                </div>
                              ) : (
                                <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-gilroy font-medium text-sm leading-[18px] text-white">
                                  ---
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}