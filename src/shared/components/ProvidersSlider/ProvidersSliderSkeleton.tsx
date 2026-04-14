import { Skeleton } from "@heroui/skeleton";
import { FC } from "react";

interface Props {
  count?: number;
}

const ProvidersSliderSkeleton: FC<Props> = ({ count = 8 }) => {
  return (
    <div className="w-full">
      <div className="w-full flex items-center justify-between mb-4">
        <div className="flex flex-col gap-1">
          <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-lg w-[120px] h-[28px]" />
          <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-md w-[80px] h-[16px]" />
        </div>
        <div className="flex gap-1">
          <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-lg w-8 h-8" />
          <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-lg w-8 h-8" />
        </div>
      </div>

      <div className="flex -ml-2 overflow-hidden">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="flex-shrink-0 w-[184px] pl-2">
            <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-[9px] w-full h-[88px]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProvidersSliderSkeleton;