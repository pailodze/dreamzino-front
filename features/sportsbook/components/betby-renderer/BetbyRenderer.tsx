"use client";
import { FC } from "react";
import { useBetby } from "@/features/sportsbook/hooks/use-betby/use-betby.hook";
import LoadingAnimation from "@/components/ui/loading-animation";
import { sportService } from "@/features/sportsbook/services/sports";

interface Props {
  isUserAuthorized: boolean;
  isUserFrozenOrSelfExcluded: boolean;
}

const BetbyRenderer: FC<Props> = ({ isUserAuthorized, isUserFrozenOrSelfExcluded }) => {
  const { containerRef, isLoading, error, reinitialize } = useBetby({
    isUserAuthorized,
    isUserFrozenOrSelfExcluded,
  });

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[700px] gap-4">
        <p className="text-white text-lg">{error}</p>
        <button
          onClick={reinitialize}
          className="px-6 py-3 bg-[#FBCE04] text-black font-semibold rounded-lg hover:bg-[#e5bc04] transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-[700px]">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingAnimation className="w-32 h-32" loop />
        </div>
      )}
      <div
        ref={containerRef}
        id="betby-container"
        className="w-full"
        style={{ minHeight: "700px" }}
      />
    </div>
  );
};

export default BetbyRenderer;
