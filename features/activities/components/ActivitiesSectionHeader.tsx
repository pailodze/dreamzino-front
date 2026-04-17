"use client";

import { FC, ReactNode, RefObject } from "react";
import CrownIcon from "@/components/ui/icons/CrownIcon";

interface Props {
  title: string;
  icon?: ReactNode;
  actionLabel?: string;
  count?: number;
  onAction?: () => void;
  scrollRef?: RefObject<HTMLDivElement | null>;
}

const ActivitiesSectionHeader: FC<Props> = ({
  title,
  icon,
  actionLabel,
  count,
  onAction,
  scrollRef,
}) => {
  const scrollLeft = () => {
    scrollRef?.current?.scrollBy({ left: -420, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef?.current?.scrollBy({ left: 420, behavior: "smooth" });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon ?? (
          <>
            <CrownIcon size={18} className="md:hidden" />
            <CrownIcon size={22} className="hidden md:inline-flex" />
          </>
        )}
        <h3 className="font-alexandria font-semibold text-[18px] leading-[1.5em] text-white md:text-[22px] md:leading-[1.36em]">
          {title}
        </h3>
      </div>

      <div className="flex items-center gap-3">
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            aria-label={actionLabel}
            className="flex h-8 items-center rounded-[20px] bg-card-mid font-montserrat text-[12.8px] font-semibold transition-colors hover:bg-card-light"
          >
            <span className="pl-3 text-text-primary">{actionLabel}</span>
            {typeof count === "number" && (
              <span className="px-3 font-montserrat text-[14px] font-semibold text-white">
                {count}
              </span>
            )}
            {typeof count !== "number" && <span className="pr-3" />}
          </button>
        )}

        {scrollRef && (
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Scroll left"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-card-mid transition-colors hover:bg-card-light"
            >
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 1L1 5L5 9" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Scroll right"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-card-mid transition-colors hover:bg-card-light"
            >
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L1 9" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivitiesSectionHeader;
