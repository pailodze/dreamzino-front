"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

export interface PillTab<T extends string = string> {
  key: T;
  label: string;
  icon?: string;
  iconW?: number;
  iconH?: number;
  iconNode?: ReactNode;
}

interface Props<T extends string> {
  tabs: PillTab<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
}

function ScrollablePillTabs<T extends string>({
  tabs,
  activeTab,
  onTabChange,
}: Props<T>) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => el.removeEventListener("scroll", updateScrollState);
  }, [updateScrollState]);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    scrollStart.current = scrollRef.current?.scrollLeft ?? 0;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const dx = e.clientX - startX.current;
    scrollRef.current.scrollLeft = scrollStart.current - dx;
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 120, behavior: "smooth" });
  };

  const scrollLeftFn = () => {
    scrollRef.current?.scrollBy({ left: -120, behavior: "smooth" });
  };

  const renderIcon = (tab: PillTab<T>, isActive: boolean) => {
    if (tab.iconNode) return tab.iconNode;
    if (!tab.icon) return null;
    return (
      <Image
        src={tab.icon}
        alt=""
        width={tab.iconW ?? 17}
        height={tab.iconH ?? 17}
        className={clsx(!isActive && "opacity-[0.67]")}
        style={
          isActive
            ? { filter: "drop-shadow(0px 0px 12px rgba(181, 110, 0, 0.5))" }
            : undefined
        }
      />
    );
  };

  return (
    <>
      {/* Desktop tabs */}
      <div className="hidden h-[44px] w-full items-center gap-1 rounded-[50px] bg-card p-1 md:flex">
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.key;
          const isLast = index === tabs.length - 1;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onTabChange(tab.key)}
              className={clsx(
                "relative flex h-full flex-1 basis-0 items-center justify-center gap-3",
                isActive ? "rounded-[50px] bg-card-mid" : undefined,
              )}
            >
              {!isActive && !isLast && (
                <span
                  className="absolute right-0 top-1/2 h-[24px] -translate-y-1/2"
                  style={{ width: 1, backgroundColor: "rgba(198, 208, 255, 0.1)" }}
                />
              )}
              {renderIcon(tab, isActive)}
              <span
                className={clsx(
                  "font-alexandria font-medium text-[16px] leading-[1.5em]",
                  isActive ? "text-white" : "text-text-secondary",
                )}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile tabs — scrollable pills */}
      <div className="relative h-[42px] md:hidden">
        <div
          ref={scrollRef}
          className="flex h-[42px] cursor-grab gap-3 overflow-x-auto px-3 active:cursor-grabbing scrollbar-hide"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={clsx(
                  "flex flex-shrink-0 items-center gap-2 rounded-full bg-card px-4 py-3",
                  isActive && "border border-primary",
                )}
                style={{
                  boxShadow: "0px 2px 6px 1px rgba(0, 0, 0, 0.2)",
                }}
              >
                {renderIcon(tab, isActive)}
                <span
                  className={clsx(
                    "font-montserrat text-[12.8px] font-semibold leading-[1.4em]",
                    isActive ? "text-white" : "text-text-primary",
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Left gradient + arrow */}
        {canScrollLeft && (
          <>
            <div
              className="pointer-events-none absolute left-0 top-0 h-[42px] w-[84px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(12, 13, 18, 1) 10%, rgba(12, 13, 18, 0) 76%)",
              }}
            />
            <button
              type="button"
              onClick={scrollLeftFn}
              aria-label="Scroll left"
              className="absolute left-3 top-[5px] flex h-8 w-8 items-center justify-center rounded-full bg-card-mid"
            >
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 1L1 5L5 9" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}

        {/* Right gradient + arrow */}
        {canScrollRight && (
          <>
            <div
              className="pointer-events-none absolute right-0 top-0 h-[42px] w-[84px]"
              style={{
                background:
                  "linear-gradient(270deg, rgba(12, 13, 18, 1) 10%, rgba(12, 13, 18, 0) 76%)",
              }}
            />
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Scroll right"
              className="absolute right-3 top-[5px] flex h-8 w-8 items-center justify-center rounded-full bg-card-mid"
            >
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L1 9" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}
      </div>
    </>
  );
}

export default ScrollablePillTabs;
