import React, { FC } from 'react';

interface BonusStatsProps {
  stats: Array<{ label: string; value: string }>;
}

const BonusStats: FC<BonusStatsProps> = ({ stats }) => {
  return (
    <>
      <div className="grid w-full grid-cols-2 gap-x-6 gap-y-4 md:hidden">
        {stats.map((stat, index) => (
          <div key={`mobile-${stat.label}-${index}`} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <div className="h-[8px] w-[8px] rounded-full bg-primary" />
              <span className="font-gilroy font-medium text-[12px] leading-[16px] text-[#ffffffcc]">
                {stat.label}
              </span>
            </div>
            <span className="font-gilroy font-bold text-[14px] leading-[16px] text-white">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <div className="hidden w-full items-center justify-end gap-3 md:flex md:gap-2">
        {stats.map((stat, index) => (
          <div
            key={`desktop-${stat.label}-${index}`}
            className="flex flex-col rounded-[8px] bg-white/5 px-3 py-2 min-w-[72px] items-center text-center"
          >
            <span className="font-gilroy font-bold text-[14px] leading-[16px] text-primary">
              {stat.value}
            </span>
            <span className="font-gilroy font-medium text-[12px] leading-[16px] text-[#ffffffcc]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default BonusStats;
