"use client";

import { Skeleton } from "@heroui/skeleton";

const skeletonClass = "!bg-[#FFFFFF14] after:!bg-transparent";

const Loading = () => (
  <div className="flex w-full flex-col gap-[26px] pb-12 pt-3 md:gap-9 md:p-[18px] md:pt-[18px]">
    {/* Header + Tabs skeleton */}
    <div className="flex flex-col gap-3 px-3 md:gap-[18px] md:px-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className={`${skeletonClass} h-6 w-6 rounded-full`} />
          <Skeleton className={`${skeletonClass} h-7 w-40 rounded-lg`} />
        </div>
        <Skeleton className={`${skeletonClass} h-[30px] w-28 rounded-full`} />
      </div>
      <Skeleton className={`${skeletonClass} h-[44px] w-full rounded-full`} />
    </div>

    {/* Content skeleton */}
    <div className="flex flex-col gap-[38px] px-3 md:gap-9 md:px-0">
      {/* Hero banner */}
      <Skeleton className={`${skeletonClass} h-[167px] w-full rounded-[22px] md:h-[170px]`} />

      {/* Store section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className={`${skeletonClass} h-7 w-24 rounded-lg`} />
          <Skeleton className={`${skeletonClass} h-8 w-24 rounded-[20px]`} />
        </div>
        <div className="flex flex-col gap-4 md:grid md:grid-cols-4 md:gap-[22px]">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className={`${skeletonClass} h-[200px] w-full rounded-[22px] md:h-[370px]`} />
          ))}
        </div>
      </div>

      {/* Missions section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className={`${skeletonClass} h-7 w-28 rounded-lg`} />
          <Skeleton className={`${skeletonClass} h-8 w-20 rounded-[20px]`} />
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:gap-[22px]">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className={`${skeletonClass} h-[153px] w-full rounded-2xl md:h-[180px] md:w-[409px]`} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Loading;
