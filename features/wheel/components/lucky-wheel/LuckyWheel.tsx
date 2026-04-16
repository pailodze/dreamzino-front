"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { Skeleton } from "@heroui/skeleton";

const LuckyWheel = dynamic(
  () => import("@lucky-canvas/react").then((mod) => mod.LuckyWheel),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center">
        <Skeleton className="rounded-full w-[340px] h-[340px]" />
      </div>
    ),
  }
) as ComponentType<any>;

export default LuckyWheel;
