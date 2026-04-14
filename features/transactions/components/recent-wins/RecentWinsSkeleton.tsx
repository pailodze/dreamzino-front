import { Skeleton } from "@heroui/skeleton";

const RecentWinsSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 items-start justify-center w-full">
      <div className="flex items-center gap-2">
        <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-lg w-6 h-6" />
        <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-lg w-[160px] h-[24px]" />
      </div>
      <div className="flex gap-2 overflow-hidden w-full">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="flex-shrink-0 w-[33.3%] md:w-[12.5%] lg:w-[10%]">
            <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-[12px] w-full aspect-[3/4]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentWinsSkeleton;
