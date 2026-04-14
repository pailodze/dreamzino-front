import { Skeleton } from "@heroui/skeleton";
import { FC } from "react";
import clsx from "clsx";

interface Props {
  variant?: "slider" | "grid";
}

const GameSkeleton: FC<Props> = ({ variant = "grid" }) => (
  <Skeleton
    className={clsx(
      "!bg-[#FFFFFF14] after:!bg-transparent rounded-xl flex-shrink-0",
      "aspect-[297/193]",
      {
        "w-[calc(47.6%-3.8px)] md:w-[calc(20%-6.4px)]": variant === "slider",
        "w-full": variant === "grid",
      }
    )}
  />
);

export default GameSkeleton;