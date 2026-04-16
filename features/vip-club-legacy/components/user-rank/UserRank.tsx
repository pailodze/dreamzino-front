import { IVipLevel } from "@/types/vip-level";
import { FC } from "react";
import Image from "next/image";
import LearnMoreButton from "@/features/vip-club-legacy/components/user-rank/LearnMoreButton";
import ProgressBar from "@/features/vip-club-legacy/components/user-rank/ProgressBar";

interface Props {
  userLevel: IVipLevel | null;
}

const UserRank: FC<Props> = async (props) => {
  if (!props.userLevel) return null;

  const currentXP = props.userLevel.currentPoints || 0;
  const requiredXP = props.userLevel.nextLevelPoints || 1;
  const xpUntilNext = requiredXP - currentXP;
  const progress = props.userLevel.progressPercentageToNextLevel ?? 0;

  return (
    <>
      <div className="flex items-center gap-4 md:gap-6 bg-white/10 backdrop-blur-[10px] border border-white/10 rounded-2xl p-5 md:p-6 relative overflow-hidden">
        <div className="relative flex-shrink-0">
          <div className="relative w-[100px] h-[100px] md:w-[130px] md:h-[130px]">
            <Image
              src={props.userLevel.level.image.fileUrl}
              fill
              alt={"User level image"}
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              {props.userLevel.level.name}
            </h2>
            <LearnMoreButton className="hidden md:block text-[16px] md:w-[295px]" />
          </div>

          <div className="flex flex-col gap-2 bg-[#FFFFFF0D] rounded-xl px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-white text-sm font-semibold">
                {currentXP} XP
              </span>
              <span className="text-white/40 text-sm">
                / {requiredXP} XP
              </span>
            </div>

            <div className="relative">
              <ProgressBar progressValue={progress} />
            </div>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
              <span className="text-white/60 text-xs">
                {xpUntilNext} XP Until {props.userLevel.nextLevel?.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      <LearnMoreButton className=" w-full md:hidden" />
    </>
  );
};

export default UserRank;
