"use client";

import LoadingAnimation from "@/shared/components/LoadingAnimation";

const LatestBetsLoading = () => {
  return (
    <div className="flex-1 rounded-[8px] backdrop-blur-[50px] bg-[#ffffff14]  overflow-hidden flex flex-col">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-2 px-5 py-3 rounded-b-[8px] !bg-[#FFFFFF14] md:!bg-[#00000052]">
        <div className="col-span-4 md:col-span-3 text-white text-[12px] font-medium">Game</div>
        <div className="col-span-3 md:col-span-2 text-white text-[12px] font-medium">Player</div>
        <div className="hidden md:block md:col-span-2 text-white text-[12px] font-medium text-center">Time</div>
        <div className="hidden md:block md:col-span-2 text-white text-[12px] font-medium text-center">Bet</div>
        <div className="col-span-3 md:col-span-2 text-white text-[12px] font-medium text-right md:text-center">Multiplier</div>
        <div className="col-span-2 md:col-span-1 text-white text-[12px] font-medium text-right">
          <span className="md:hidden">Profit</span>
          <span className="hidden md:inline">Pay</span>
        </div>
      </div>

      {/* Loading Animation */}
      <div className="flex items-center justify-center min-h-[300px]">
        <LoadingAnimation width={500} height={300} loop />
      </div>
    </div>
  );
};

export default LatestBetsLoading;
