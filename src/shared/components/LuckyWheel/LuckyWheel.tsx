"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@heroui/skeleton";

// Dynamically import the heavy @lucky-canvas/react library
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error - @lucky-canvas/react lacks proper TypeScript definitions
const LuckyWheelComponent = dynamic(
  () => import("@lucky-canvas/react").then((mod) => mod.LuckyWheel),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center">
        <Skeleton className="rounded-full w-[340px] h-[340px]" />
      </div>
    ),
  }
);

export default LuckyWheelComponent;
